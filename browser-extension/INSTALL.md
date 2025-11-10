# 🚀 TrueLens Extension - Quick Installation Guide

## ✅ **Fixed Issues**
- ❌ Removed problematic icon references
- ✅ Added missing permissions (contextMenus, notifications)
- ✅ All JavaScript files validated (no syntax errors)
- ✅ Manifest.json is now clean and working

## 📦 **Installation Steps**

### **Step 1: Open Chrome Extensions**
1. Open Google Chrome
2. Go to `chrome://extensions/`
3. Enable **"Developer mode"** (toggle in top-right)

### **Step 2: Load Extension**
1. Click **"Load unpacked"**
2. Navigate to: `/Users/srinivasarao/Desktop/TRUE LENS/browser-extension/`
3. Select the folder
4. Click **"Select"**

### **Step 3: Verify Installation**
✅ Extension should appear in your extensions list
✅ Look for "TrueLens - AI Reality Detector" 
✅ Status should be "Enabled"
✅ No error messages

## 🧪 **Testing Instructions**

### **Test 1: Basic Functionality**
1. **Pin Extension**: Click puzzle piece → Pin TrueLens
2. **Click Extension Icon**: Should open popup interface
3. **Check Popup**: Should show stats, toggles, and buttons

### **Test 2: Social Media Testing**
1. **Go to YouTube**: `https://youtube.com`
2. **Look for**: Floating TrueLens button (right side)
3. **Browse videos**: Detection badges should appear
4. **Click badges**: Should open analysis modal

### **Test 3: Manual Analysis**
1. **Open extension popup**
2. **Click "🔍 Analyze Current Page"**
3. **Watch for**: New detection indicators
4. **Check console**: Press F12 → Console tab for logs

### **Test 4: Context Menu**
1. **Right-click any image/video**
2. **Look for**: "🔍 Analyze with TrueLens"
3. **Click it**: Should trigger analysis

## 🐛 **Troubleshooting**

### **If Extension Won't Load**
```bash
# Check all files exist
ls -la /Users/srinivasarao/Desktop/TRUE\ LENS/browser-extension/
```

Should show:
- ✅ manifest.json
- ✅ content.js  
- ✅ background.js
- ✅ popup.html
- ✅ popup.js
- ✅ styles.css

### **If No Detection Badges Appear**
1. **Refresh the page**
2. **Check Developer Console** (F12)
3. **Look for error messages**
4. **Try different social media site**

### **If Popup Won't Open**
1. **Check for JavaScript errors**
2. **Reload extension**: Toggle off/on in chrome://extensions/
3. **Try different browser tab**

## 🔍 **Expected Behavior**

### **On Social Media Sites**
- ✅ Floating TrueLens button appears
- ✅ Detection badges show on content
- ✅ Clicking badges opens analysis modal
- ✅ Console shows loading messages

### **Extension Popup**
- ✅ Shows protection status
- ✅ Displays statistics
- ✅ Has working toggles
- ✅ All buttons functional

### **Analysis Results**
- ✅ Shows verdict (Real/Possibly AI/AI Generated)
- ✅ Displays confidence percentage
- ✅ Lists risk factors
- ✅ Provides reporting options

## 🎯 **Quick Test Checklist**

- [ ] Extension loads without errors
- [ ] Popup opens and shows interface
- [ ] Floating button appears on YouTube
- [ ] Detection badges show on content
- [ ] Clicking badges opens analysis
- [ ] Manual analysis button works
- [ ] Context menu option appears
- [ ] Console shows TrueLens messages

## 📞 **Need Help?**

If you encounter issues:
1. **Check browser console** for error messages
2. **Verify all files** are in the extension folder
3. **Try reloading** the extension
4. **Test on different** social media platforms

**The extension should work immediately after installation!** 🚀
