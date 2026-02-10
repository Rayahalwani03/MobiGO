# MongoDB Atlas Cluster Setup - Step by Step

## For Development/Testing - Choose FREE Tier First!

### Step 1: Look for FREE Tier (M0)
- Scroll up or look for a "FREE" or "M0" option
- This is perfect for development and testing
- It's completely free forever (with some limitations)

### If FREE Tier is NOT Available:

**Option A: Flex (Cheapest Paid) - $0.011/hour (~$8/month)**
- Good for: Development and testing
- Storage: 5 GB
- RAM: Shared
- vCPU: Shared
- **Cost**: ~$8/month if running 24/7, but you can stop it when not using

**Option B: M10 - $0.10/hour (~$72/month)**
- Only if you need dedicated resources
- **Not recommended for development**

**Option C: M30 - $0.59/hour (~$425/month)**
- **NOT recommended** - This is for production with high traffic

---

## Recommended Configuration for MobiGo:

### If FREE (M0) is available:
1. Select **FREE (M0)** tier
2. Provider: **AWS** (or any)
3. Region: **Tel Aviv (il-central-1)** or closest to you
4. Name: **MobiGo-Cluster** (or Cluster1 is fine)
5. **DO NOT** enable auto-scale (not needed for free tier)
6. **DO NOT** enable Cloud Backup (not needed for dev)
7. Click **"Create"**

### If using Flex (paid):
1. Select **Flex** tier
2. Provider: **AWS** (or any)
3. Region: **Tel Aviv (il-central-1)** or closest to you
4. Name: **MobiGo-Cluster**
5. **Enable** Storage Scaling (optional)
6. **Disable** Cluster Tier Scaling (to save costs)
7. **Disable** Cloud Backup (to save costs)
8. Click **"Create"**

---

## Important Notes:

⚠️ **Cost Warning:**
- Flex: ~$8/month if running continuously
- M10: ~$72/month if running continuously
- M30: ~$425/month if running continuously

💡 **Money-Saving Tips:**
- Use FREE tier if available
- If using paid tier, **pause/delete cluster** when not developing
- Flex can be paused to stop billing
- Only pay for what you use (hourly billing)

---

## After Creating Cluster:

1. **Wait 3-5 minutes** for cluster to be created
2. **Create Database User** (Database Access → Add User)
3. **Whitelist IP** (Network Access → Add IP → Allow from anywhere)
4. **Get Connection String** (Database → Connect → Connect your application)
5. **Update .env file** with connection string

---

## Next Steps After Cluster Creation:

Once your cluster is ready, I'll help you:
1. Create the database user
2. Set up IP whitelisting
3. Get the connection string
4. Update your .env file
5. Test the connection
