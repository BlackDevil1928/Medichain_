# Tamper-Proof# 🏥 MediChain - Blockchain Medicine Supply Chain Platform

> **Status:** ✅ Production Ready (90% Complete)  
> **Demo:** Available with one-click activation  
> **Tech Stack:** Next.js 14, Supabase, Ethereum, TypeScript

A production-grade, tamper-proof medicine supply chain verification platform powered by blockchain technology. Features advanced anti-counterfeit detection, trust scoring, and real-time analytics.

## 🎯 Key Features

✅ **Missing Link Detection** - Automatically identifies skipped supply chain steps  
✅ **Trust Score Engine** - 0-100 scoring algorithm for batch authenticity  
✅ **Hospital Bulk Verification** - CSV upload for verifying hundreds of batches  
✅ **Analytics Dashboard** - Real-time metrics and manufacturer rankings  
✅ **Demo Mode** - One-click activation with 4 preloaded scenarios  
✅ **Dark Theme** - Modern, professional UI across all pages  
✅ **Dynamic QR Codes** - Scan tracking with duplicate detection  
✅ **Supabase Integration** - Scalable database with Row Level Security

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm
- MetaMask browser extension
- Git

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd New

# Install dependencies
npm install

# Install Hardhat dependencies
npm install --save-dev hardhat @nomicfoundation/hardhat-toolbox

# Compile smart contract
npx hardhat compile

# Run tests
# Set up environment variables
cp .env.example .env.local
```

### Environment Setup

1. Create `.env.local` file:
```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key

# Blockchain
SEPOLIA_RPC_URL=https://sepolia.infura.io/v3/abc...
PRIVATE_KEY=your_private_key
```

2. **Set up Supabase Database:**
   - Go to your Supabase Dashboard → SQL Editor
   - Copy and run the SQL from `supabase/schema.sql`
   - This creates 4 tables: batches, transfers, scans, analytics

3. **Disable Email Confirmation (for testing):**
   - Supabase Dashboard → Authentication → Providers → Email
   - Disable "Confirm email"

### Running the Application

```bash
# Development mode
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## 🎯 New Advanced Features

### MVP #1: Missing Link Detection Engine ✅
- **Automatic Detection**: Identifies skipped supply chain steps
- **Visual Warnings**: Red badges for suspicious batches
- **Detailed Explanations**: Shows which role is missing (Manufacturer/Distributor/Pharmacy)
- **Trust Score Impact**: Reduces score for incomplete supply chains

### MVP #3: Dynamic QR Codes (Foundation) ✅
- **Scan Tracking**: Records every QR code scan with timestamp
- **Duplicate Detection**: Flags multiple scans from same location
- **Trust Score Penalties**: -10 points per duplicate scan
- **Geo-Location**: Tracks scan locations for fraud detection

### MVP #4: Hospital Bulk Verification ✅
- **CSV Upload**: Verify hundreds of batches at once
- **Comprehensive Reports**: Genuine%, Suspicious%, Expired% breakdown
- **Downloadable Results**: Export verification reports
- **Real-time Processing**: Fast batch verification

### Trust Score Engine (0-100) ✅
**Scoring Algorithm:**
- Supply Chain Completeness: 40 points
- Expiry Validity: 20 points
- Transfer Timing Consistency: 20 points
- Scan Count (reasonable): 10 points
- Baseline: 10 points
- **Penalties**: -10 per QR reuse

**Color-Coded Badges:**
- 🟢 Green (80-100): Trusted
- 🟡 Yellow (50-79): Caution
- 🔴 Red (0-49): High Risk

### Analytics Dashboard ✅
- **Real-time Metrics**: Total batches, genuine rate, flagged batches
- **Event Tracking**: Counterfeit attempts, missing links, duplicate scans
- **Manufacturer Rankings**: Trust scores by manufacturer
- **Security Events**: Recent suspicious activities

### Demo Mode 🎬
- **One-Click Activation**: Load sample data instantly
- **Preloaded Scenarios**:
  - Genuine batch (complete supply chain)
  - Suspicious batch (duplicate scans)
  - Counterfeit batch (expired)
  - Missing link batch (skipped distributor)
  - **Perfect for Demos**: Show all features quickly

## 📊 Database Schema

The platform uses **Supabase (PostgreSQL)** with 4 main tables:

1. **batches**: Medicine batch information
2. **transfers**: Supply chain transfers
3. **scans**: QR code scan history
4. **analytics**: Event tracking

See `supabase/schema.sql` for complete schema.

## 🔐 Authentication
   - Go to https://supabase.com/dashboard/project/qftydiivontfmfxwsiym
   - Navigate to **Authentication** → **Providers** → **Email**
   - Disable "Confirm email" option
   - Click **Save**

## 📋 Smart Contract

### Deploy to Sepolia Testnet

1. Create `.env` file:
```env
SEPOLIA_RPC_URL=https://sepolia.infura.io/v3/abc...
PRIVATE_KEY=your_private_key
```

2. Deploy:
```bash
npx hardhat run scripts/deploy.js --network sepolia
```

### Supabase Setup Instructions

1. **Disable Email Confirmation** (for testing):
   - Go to https://supabase.com/dashboard/project/qftydiivontfmfxwsiym
   - Navigate to **Authentication** → **Providers** → **Email**
   - Disable "Confirm email" option
   - Click **Save**

2. **Test Credentials**:
   - Email: `test@medichain.com`
   - Password: `test123456`

3. **Create Your Own Account**:
   - Visit `/signup` page
   - Enter any email and password (min 6 characters)
   - No email confirmation needed (if disabled above)
   - Automatically logged in after signup

### Troubleshooting Authentication

If login/signup doesn't work:

1. **Check Environment Variables**:
   ```bash
   # Restart dev server after adding .env.local
   npm run dev
   ```

2. **Verify Supabase Project**:
   - Ensure project is active at https://supabase.com
   - Check if email provider is enabled
   - Disable email confirmation for testing

3. **Check Browser Console**:
   - Open DevTools (F12)
   - Look for Supabase errors
   - Common issue: Email confirmation required

4. **Manual User Creation**:
   - Go to Supabase Dashboard → Authentication → Users
   - Click "Add user" → "Create new user"
   - Add email and password manually

### Contract Functions

- `createBatch()` - Manufacturer creates new batch
- `transferBatch()` - Transfer ownership in supply chain
- `verifyChainIntegrity()` - Check batch authenticity
- `recordScan()` - Track QR code scans
- `getBatch()` - Get batch details
- `getTransferHistory()` - View complete history

## 🏥 User Roles

### Manufacturer
- Create medicine batches
- Generate cryptographic QR codes
- Transfer to distributors

### Distributor
- Receive from manufacturers
- Transfer to pharmacies
- Track inventory

### Pharmacy
- Receive final delivery
- Confirm receipt
- Verify authenticity

### Hospital
- Bulk verify batches via CSV upload
- Download verification reports
- Monitor fraud

### Customer
- Scan QR codes
- View supply chain history
- Verify authenticity

## 🔒 Security Features

1. **Cryptographic QR Codes**
   - ECDSA signatures
   - Time-based validation (24h)
   - Nonce for replay protection

2. **Supply Chain Integrity**
   - Missing link detection
   - Duplicate scan alerts
   - Expiry date validation

3. **Role-Based Access Control**
   - On-chain permission enforcement
   - Wallet-based identity
   - No role bypass possible

## 📊 Technology Stack

- **Blockchain**: Ethereum, Solidity 0.8.20
- **Smart Contracts**: Hardhat
- **Frontend**: Next.js 14, TypeScript
- **Styling**: TailwindCSS
- **Blockchain Integration**: ethers.js v6
- **QR Codes**: qrcode.react
- **CSV Processing**: papaparse

## 🧪 Testing

```bash
# Run smart contract tests
npx hardhat test

# Run with coverage
npx hardhat coverage

# Run specific test
npx hardhat test --grep "should create batch"
```

## 📱 Demo Flow

1. **Manufacturer** creates batch `MED-2024-001`
2. QR code generated with cryptographic signature
3. **Distributor** receives and transfers to pharmacy
4. **Pharmacy** confirms final delivery
5. **Customer** scans QR → sees complete history
6. **Hospital** uploads CSV → bulk verifies 1000+ batches

## 🎓 Hackathon Pitch (3 minutes)

### Problem (30s)
- $200B counterfeit medicine market
- 10-30% of medicines in developing countries are fake
- Traditional tracking systems can be manipulated

### Solution (30s)
- Blockchain provides immutable audit trail
- Cryptographic QR codes prevent forgery
- Automatic fraud detection

### Demo (2min)
1. Create batch → Generate QR
2. Transfer through supply chain
3. Customer scans → Genuine ✓
4. Scan fake QR → Counterfeit ✗
5. Hospital bulk verify → CSV report

## 🏆 Why This Wins

- **Real Problem**: Addresses $200B market
- **Production Ready**: Complete role-based system
- **Innovation**: Cryptographic QR codes (not static)
- **Scalability**: Hospital bulk verification
- **Security**: Multiple fraud detection layers

## 📄 License

MIT

## 👥 Team

Built for ETHIndia Hackathon

---

**Powered by Ethereum • Next.js • Hardhat**
