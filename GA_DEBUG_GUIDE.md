# Google Analytics Troubleshooting Guide

## Problem
Google Analytics G-6GC35K1K2Z is installed correctly but not tracking visitors in Realtime reports.

## Verification Steps

### 1. Check Browser Console (F12)
Open minikauppa.fi in browser, press F12, go to Console tab:

```javascript
// Check if gtag is loaded
typeof gtag
// Should return: "function"

// Check dataLayer
window.dataLayer
// Should return: Array with tracking data

// Manually send a test event
gtag('event', 'test_event', { 'event_category': 'test' });
```

### 2. Check Network Tab (F12 → Network)
Filter by "google-analytics" or "collect":
- You should see requests to: `https://www.google-analytics.com/g/collect?...`
- Check Status: Should be 200 OK
- If blocked (red) → AdBlock or privacy extension is blocking

### 3. Browser Privacy Settings
- **Chrome/Edge**: Settings → Privacy → "Block third-party cookies" should be OFF for testing
- **Firefox**: Settings → Privacy → "Standard" mode (not Strict)
- **Safari**: Preferences → Privacy → "Prevent cross-site tracking" OFF for testing

### 4. Common Blocking Issues
- ✅ AdBlock Plus
- ✅ uBlock Origin
- ✅ Brave Browser (blocks by default)
- ✅ Privacy Badger
- ✅ Ghostery
- ✅ DuckDuckGo Privacy Extension
- ✅ Firefox Enhanced Tracking Protection (Strict mode)
- ✅ Corporate/School network firewalls

### 5. Google Analytics Property Configuration
Go to: https://analytics.google.com/

#### Step 1: Verify Data Stream
1. Admin (bottom left)
2. Property → Data Streams
3. Click on your Web stream
4. **Check**: Stream URL matches `https://minikauppa.fi`
5. **Check**: Stream status is "Active" (not paused)
6. **Check**: "Enhanced measurement" is enabled

#### Step 2: Check DebugView
1. Admin → DebugView
2. Enable debug mode by adding this to URL: `https://minikauppa.fi?debug_mode=1`
3. OR install "Google Analytics Debugger" Chrome extension
4. Visit site and check DebugView for incoming events

#### Step 3: Check Data Filters
1. Admin → Property → Data Settings → Data Filters
2. **Check**: No IP filters excluding your traffic
3. **Check**: "Developer Traffic" filter is not blocking internal traffic

#### Step 4: Check Data Retention
1. Admin → Property → Data Settings → Data Retention
2. Should be set to at least "2 months" or "14 months"

### 6. Testing Procedure

#### Test A: Clean Browser Test
1. Open **Incognito/Private** window
2. Disable ALL extensions (including AdBlock)
3. Visit: `https://minikauppa.fi`
4. Browse for 30 seconds
5. Check GA Realtime → Should show "1 active user"

#### Test B: Manual Event Test
1. Open minikauppa.fi
2. Open Console (F12)
3. Run: `gtag('event', 'manual_test', { 'test_param': 'debug' });`
4. Check GA Realtime → Events → Should show "manual_test" event

#### Test C: Network Request Test
1. Open minikauppa.fi
2. Open Network tab (F12)
3. Filter: "collect"
4. Reload page
5. **Should see**: Multiple requests to `www.google-analytics.com/g/collect`
6. **If NO requests**: Something is blocking gtag script

### 7. Alternative: Server-Side Tracking (If client-side blocked)

If many visitors use AdBlock, consider:
- **Google Tag Manager** (harder to block)
- **Server-side tracking** via backend
- **Cloudflare Analytics** (can't be blocked)

### 8. Wait Times

- **Realtime Reports**: Should be INSTANT (0-5 seconds)
- **Standard Reports**: 24-48 hours delay
- **New Property**: Sometimes needs 24 hours to activate

## Most Likely Causes (Your Case)

Since code is correct and deployed:

1. **AdBlock** - Most common cause (60% of tech users have AdBlock)
2. **Browser Privacy** - Firefox Enhanced Tracking Protection blocks GA by default
3. **Data Stream Misconfiguration** - Stream URL might not match domain
4. **Property Not Activated** - New GA4 properties sometimes need 24-48 hours

## Quick Fix: Add Manual Event Button (For Testing)

Add this button to your site temporarily:

```javascript
<button onClick={() => {
  gtag('event', 'test_button_click', {
    'event_category': 'engagement',
    'event_label': 'debug_test'
  });
  alert('Event sent! Check GA Realtime.');
}}>
  Test GA
</button>
```

If this button works in GA Realtime, then GA is working but pageviews might be filtered.

## Next Steps

1. Check DebugView with `?debug_mode=1`
2. Test in Incognito + All Extensions Disabled
3. Check Data Stream configuration
4. Verify no IP filters in Data Filters
5. Wait 24 hours if property is brand new
6. Consider Cloudflare Analytics as backup (can't be blocked)

## Contact Info

If still not working after these steps, check:
- Google Analytics Community: https://support.google.com/analytics/community
- GA4 Setup Assistant in Google Analytics Admin
