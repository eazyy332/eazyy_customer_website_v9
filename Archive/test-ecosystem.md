# Eazyy Ecosystem End-to-End Test Plan

## Test Scenarios

### 1. Standard Order Flow
- **Customer Web**: Create order with items → scheduling → payment
- **Backend**: Order stored in DB, email triggered
- **Facility App**: Order appears, items verified, status updated
- **Driver App**: Route planned, scans executed, POD completed
- **Admin Panel**: Live tracking visible throughout

### 2. Custom Quote Flow
- **Customer Web**: Submit custom quote request with photos
- **Backend**: Quote stored, facility notified
- **Facility App**: Review quote, set price, approve
- **Backend**: Email sent to customer with approval link
- **Customer Web**: Customer accepts quote → creates order
- **Continue**: Standard flow from order creation

### 3. Discrepancy Flow
- **Standard Flow**: Order reaches facility verification
- **Facility App**: Staff finds discrepancies (missing/extra items)
- **Backend**: Discrepancy items recorded, customer notified
- **Customer Web**: Customer reviews discrepancies, approves/declines
- **Backend**: Order totals updated, status progresses
- **Continue**: Standard flow resumes

### 4. Driver Offline/Online Sync
- **Driver App**: Work offline, queue scans/locations/PODs
- **Backend**: Sync when online, validate state machine
- **Admin Panel**: See real-time location updates

## Test Execution Order
1. Standard order flow (baseline)
2. Custom quote flow (complex approval)
3. Discrepancy flow (exception handling)
4. Driver sync validation
5. Admin monitoring verification
