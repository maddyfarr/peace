# ✅ Rich Days - Testing Checklist

Use this checklist to verify everything works before deploying and after deployment.

## 🧪 Local Testing (Before Deploy)

### Authentication Flow
- [ ] Visit `http://localhost:5173` - should redirect to `/login`
- [ ] Click "Sign up" link
- [ ] Create account with:
  - Email: `user1@test.com`
  - Password: `password123`
  - Name: `Test User 1`
- [ ] Should auto-login and redirect to home page
- [ ] Should see "Welcome back, Test User 1" at top
- [ ] Refresh page - should stay logged in (session persistence)

### Home Page
- [ ] Select a mood ("Good", "Okay", or "Tough")
- [ ] Should see "No moments captured yet today"
- [ ] Click "+ Add a meaningful moment" button

### Add Moment
- [ ] Select a category (e.g., "People")
- [ ] Activities should appear for that category
- [ ] Select an activity (e.g., "Deep conversation")
- [ ] Select a feeling (e.g., "Grateful")
- [ ] Optionally add a note
- [ ] Click "Save Moment"
- [ ] Should redirect back to home
- [ ] Should see the moment appear under "Meaningful moments today"

### Timeline
- [ ] Click "Timeline" in bottom navigation
- [ ] Should see the moment you just created
- [ ] Should show date, category, activity, feeling
- [ ] Note should be visible if you added one

### Insights
- [ ] Click "Insights" in bottom navigation
- [ ] Should see "1 moment captured" (or however many you added)
- [ ] Should see category breakdown
- [ ] Should see feeling breakdown
- [ ] Should see "Category Insights" section

### Multi-User Data Isolation
- [ ] Click logout button (top-right on Home)
- [ ] Should redirect to login page
- [ ] Click "Sign up" to create a second account
- [ ] Create account with:
  - Email: `user2@test.com`
  - Password: `password456`
  - Name: `Test User 2`
- [ ] Should see "Welcome back, Test User 2"
- [ ] **CRITICAL**: Should see NO moments (empty state)
- [ ] Add a different moment as User 2
- [ ] Check Timeline and Insights - should only see User 2's data
- [ ] Logout
- [ ] Login as `user1@test.com` again
- [ ] **CRITICAL**: Should only see User 1's moments, NOT User 2's
- [ ] ✅ If data is isolated, multi-user works!

## 🚀 Production Testing (After Deploy)

### Deployment Smoke Test
- [ ] Visit your deployed URL
- [ ] Should load without errors
- [ ] Should redirect to `/login`
- [ ] Should see styled login page (not broken CSS)

### Full User Flow
- [ ] Sign up with real email (yours)
- [ ] Create account successfully
- [ ] Add 2-3 moments
- [ ] Set today's mood
- [ ] View Timeline
- [ ] View Insights
- [ ] Logout
- [ ] Login again with same credentials
- [ ] Should see your moments still there
- [ ] Logout

### Multi-Device Test
- [ ] Login on desktop browser
- [ ] Add a moment
- [ ] Open same URL on mobile browser
- [ ] Login with same account
- [ ] Should see the moment from desktop
- [ ] Add a moment from mobile
- [ ] Refresh desktop
- [ ] Should see the mobile moment
- [ ] ✅ Cross-device sync works!

### Different User Test
- [ ] Logout
- [ ] Sign up with different email
- [ ] Should NOT see previous user's data
- [ ] Add unique moments
- [ ] Logout
- [ ] Login as first user
- [ ] Should NOT see second user's data
- [ ] ✅ Data isolation confirmed in production!

## 🐛 Common Issues & Fixes

### Issue: "Unauthorized" errors
**Fix**: 
- Check browser console for errors
- Try logging out and back in
- Clear browser cookies/storage
- Check Supabase Edge Function logs

### Issue: Data not saving
**Fix**:
- Check browser Network tab (F12)
- Look for failed API calls
- Check Supabase dashboard → Edge Functions → Logs
- Ensure authentication token is being sent

### Issue: Can't sign up
**Fix**:
- Ensure password is 6+ characters
- Try different email
- Check Supabase Auth dashboard for blocked users
- Check Edge Function logs for signup errors

### Issue: Session doesn't persist
**Fix**:
- Check if cookies are enabled in browser
- Check browser storage (localStorage should have Supabase session)
- Try in incognito mode
- Check if browser is blocking third-party cookies

### Issue: Styles are broken
**Fix**:
- Hard refresh (Ctrl+Shift+R or Cmd+Shift+R)
- Check if Tailwind CSS is building correctly
- Ensure `dist/` folder has CSS files
- Check browser console for 404 errors

## 📊 Performance Checks

- [ ] Home page loads in < 2 seconds
- [ ] Adding a moment completes in < 1 second
- [ ] Timeline loads all moments in < 3 seconds
- [ ] Insights calculates in < 2 seconds
- [ ] Navigation between pages is instant

## 🔒 Security Checks

- [ ] Cannot access `/` without login (redirects to `/login`)
- [ ] Cannot access `/add` without login
- [ ] Cannot access `/insights` without login
- [ ] Cannot access `/timeline` without login
- [ ] Logout properly clears session
- [ ] Cannot see other users' data
- [ ] Access token is not visible in URL
- [ ] Service role key is not in frontend code

## 📱 Mobile Responsiveness

- [ ] All buttons are easily tappable (48px+ height)
- [ ] Text is readable without zooming
- [ ] Forms work on mobile keyboard
- [ ] Bottom navigation doesn't overlap content
- [ ] No horizontal scrolling
- [ ] Mood buttons fit on one row
- [ ] Cards stack properly

## ✨ Polish Checks

- [ ] All icons load correctly
- [ ] Colors match design (warm beige/brown)
- [ ] Rounded corners on all interactive elements
- [ ] Hover states work on desktop
- [ ] Loading states show during API calls
- [ ] Error messages are clear and helpful
- [ ] Empty states have call-to-action buttons

## 🎉 Ready to Share!

If all checkboxes are ✅, your app is ready for real users!

### Next Steps After Testing:
1. Share URL with 2-3 friends for beta testing
2. Ask them to sign up and use for a few days
3. Collect feedback
4. Iterate on features
5. Share more widely

---

**Remember**: You can always add more features later. Start simple, get feedback, improve! 🚀
