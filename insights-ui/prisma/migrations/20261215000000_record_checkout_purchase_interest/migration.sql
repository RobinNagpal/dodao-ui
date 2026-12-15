-- AlterTable
ALTER TABLE "credit_purchase_interests" ADD COLUMN     "checkout_session_id" TEXT,
ADD COLUMN     "kind" TEXT NOT NULL DEFAULT 'buying-paused',
ADD COLUMN     "purchased_at" TIMESTAMP(3);

-- CreateIndex
CREATE UNIQUE INDEX "credit_purchase_interests_checkout_session_id_key" ON "credit_purchase_interests"("checkout_session_id");
