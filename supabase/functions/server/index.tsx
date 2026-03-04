import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import { createClient } from "npm:@supabase/supabase-js@2";
import * as kv from "./kv_store.tsx";

const app = new Hono();

// Enable logger
app.use('*', logger(console.log));

// Enable CORS for all routes and methods
app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

// Health check endpoint
app.get("/make-server-e0c52f5f/health", (c) => {
  return c.json({ status: "ok" });
});

// Helper function to get authenticated user
async function getAuthenticatedUser(authHeader: string | null) {
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return null;
  }
  
  const accessToken = authHeader.split(' ')[1];
  const supabase = createClient(
    Deno.env.get('SUPABASE_URL')!,
    Deno.env.get('SUPABASE_ANON_KEY')!
  );
  
  const { data: { user }, error } = await supabase.auth.getUser(accessToken);
  if (error || !user) {
    console.error(`Authentication error: ${error?.message}`);
    return null;
  }
  
  return user;
}

// Signup endpoint
app.post("/make-server-e0c52f5f/signup", async (c) => {
  try {
    const body = await c.req.json();
    const { email, password, name } = body;
    
    if (!email || !password) {
      return c.json({ error: "Email and password are required" }, 400);
    }
    
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL')!,
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
    );
    
    const { data, error } = await supabase.auth.admin.createUser({
      email,
      password,
      user_metadata: { name: name || email.split('@')[0] },
      // Automatically confirm the user's email since an email server hasn't been configured.
      email_confirm: true
    });
    
    if (error) {
      console.error(`Signup error: ${error.message}`);
      return c.json({ error: error.message }, 400);
    }
    
    console.log(`User created: ${data.user.id}`);
    return c.json({ success: true, user: { id: data.user.id, email: data.user.email } });
  } catch (error) {
    console.error(`Error during signup: ${error}`);
    return c.json({ error: "Failed to create user", details: String(error) }, 500);
  }
});

// Save a moment (protected)
app.post("/make-server-e0c52f5f/moments", async (c) => {
  try {
    const user = await getAuthenticatedUser(c.req.header('Authorization'));
    if (!user) {
      return c.json({ error: "Unauthorized - please log in" }, 401);
    }
    
    const body = await c.req.json();
    const { category, activity, feeling, note, timestamp } = body;
    
    if (!category || !activity || !feeling || !timestamp) {
      return c.json({ error: "Missing required fields" }, 400);
    }
    
    const momentId = `user:${user.id}:moment:${timestamp}`;
    const moment = {
      id: momentId,
      userId: user.id,
      category,
      activity,
      feeling,
      note: note || "",
      timestamp,
      createdAt: new Date().toISOString()
    };
    
    await kv.set(momentId, moment);
    console.log(`Created moment for user ${user.id}: ${momentId}`);
    
    return c.json({ success: true, moment });
  } catch (error) {
    console.error(`Error creating moment: ${error}`);
    return c.json({ error: "Failed to create moment", details: String(error) }, 500);
  }
});

// Get all moments (protected)
app.get("/make-server-e0c52f5f/moments", async (c) => {
  try {
    const user = await getAuthenticatedUser(c.req.header('Authorization'));
    if (!user) {
      return c.json({ error: "Unauthorized - please log in" }, 401);
    }
    
    const moments = await kv.getByPrefix(`user:${user.id}:moment:`);
    
    // Sort by timestamp descending (newest first)
    const sortedMoments = moments.sort((a: any, b: any) => {
      return new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime();
    });
    
    console.log(`Retrieved ${sortedMoments.length} moments for user ${user.id}`);
    return c.json({ moments: sortedMoments });
  } catch (error) {
    console.error(`Error retrieving moments: ${error}`);
    return c.json({ error: "Failed to retrieve moments", details: String(error) }, 500);
  }
});

// Save daily mood (protected)
app.post("/make-server-e0c52f5f/mood", async (c) => {
  try {
    const user = await getAuthenticatedUser(c.req.header('Authorization'));
    if (!user) {
      return c.json({ error: "Unauthorized - please log in" }, 401);
    }
    
    const body = await c.req.json();
    const { date, mood } = body;
    
    if (!date || !mood) {
      return c.json({ error: "Missing required fields" }, 400);
    }
    
    const moodId = `user:${user.id}:mood:${date}`;
    const moodEntry = {
      date,
      mood,
      updatedAt: new Date().toISOString()
    };
    
    await kv.set(moodId, moodEntry);
    console.log(`Saved mood for user ${user.id} on ${date}: ${mood}`);
    
    return c.json({ success: true, moodEntry });
  } catch (error) {
    console.error(`Error saving mood: ${error}`);
    return c.json({ error: "Failed to save mood", details: String(error) }, 500);
  }
});

// Get mood for a specific date (protected)
app.get("/make-server-e0c52f5f/mood/:date", async (c) => {
  try {
    const user = await getAuthenticatedUser(c.req.header('Authorization'));
    if (!user) {
      return c.json({ error: "Unauthorized - please log in" }, 401);
    }
    
    const date = c.req.param("date");
    const moodId = `user:${user.id}:mood:${date}`;
    const moodEntry = await kv.get(moodId);
    
    if (!moodEntry) {
      return c.json({ mood: null });
    }
    
    return c.json({ mood: moodEntry });
  } catch (error) {
    console.error(`Error retrieving mood: ${error}`);
    return c.json({ error: "Failed to retrieve mood", details: String(error) }, 500);
  }
});

// Get insights (analytics) (protected)
app.get("/make-server-e0c52f5f/insights", async (c) => {
  try {
    const user = await getAuthenticatedUser(c.req.header('Authorization'));
    if (!user) {
      return c.json({ error: "Unauthorized - please log in" }, 401);
    }
    
    const moments = await kv.getByPrefix(`user:${user.id}:moment:`);
    
    // Calculate insights for last 30 days
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    
    const recentMoments = moments.filter((m: any) => {
      return new Date(m.timestamp) >= thirtyDaysAgo;
    });
    
    // Category counts
    const categoryCounts: Record<string, number> = {};
    const feelingCounts: Record<string, number> = {};
    const categoryFeelings: Record<string, string[]> = {};
    
    recentMoments.forEach((m: any) => {
      // Count categories
      categoryCounts[m.category] = (categoryCounts[m.category] || 0) + 1;
      
      // Count feelings
      feelingCounts[m.feeling] = (feelingCounts[m.feeling] || 0) + 1;
      
      // Track feelings per category
      if (!categoryFeelings[m.category]) {
        categoryFeelings[m.category] = [];
      }
      categoryFeelings[m.category].push(m.feeling);
    });
    
    // Find most common feeling for each category
    const categoryTopFeelings: Record<string, string> = {};
    Object.keys(categoryFeelings).forEach((category) => {
      const feelings = categoryFeelings[category];
      const feelingCount: Record<string, number> = {};
      feelings.forEach((f) => {
        feelingCount[f] = (feelingCount[f] || 0) + 1;
      });
      
      let maxCount = 0;
      let topFeeling = "";
      Object.entries(feelingCount).forEach(([feeling, count]) => {
        if (count > maxCount) {
          maxCount = count;
          topFeeling = feeling;
        }
      });
      
      categoryTopFeelings[category] = topFeeling;
    });
    
    console.log(`Generated insights from ${recentMoments.length} recent moments for user ${user.id}`);
    
    return c.json({
      totalMoments: recentMoments.length,
      categoryCounts,
      feelingCounts,
      categoryTopFeelings
    });
  } catch (error) {
    console.error(`Error generating insights: ${error}`);
    return c.json({ error: "Failed to generate insights", details: String(error) }, 500);
  }
});

Deno.serve(app.fetch);