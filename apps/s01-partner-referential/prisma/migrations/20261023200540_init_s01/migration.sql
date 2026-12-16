-- CreateTable
CREATE TABLE "partner" (
    "id" TEXT NOT NULL,
    "code" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "type" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'ACTIVE',
    "group_id" TEXT,
    "is_apporteur" BOOLEAN NOT NULL DEFAULT false,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "partner_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "partner_appetite" (
    "id" TEXT NOT NULL,
    "partner_id" TEXT NOT NULL,
    "branch" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "guarantee" TEXT NOT NULL,
    "retention" DECIMAL(18,2) NOT NULL,
    "treatyCapacity" DECIMAL(18,2) NOT NULL,
    "autoCapacity" DECIMAL(18,2) NOT NULL,
    "active" BOOLEAN NOT NULL DEFAULT true,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "partner_appetite_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "partner_treaty" (
    "id" TEXT NOT NULL,
    "partner_id" TEXT NOT NULL,
    "branch" TEXT NOT NULL,
    "type" TEXT NOT NULL,
    "limits" JSONB NOT NULL,
    "active_from" TIMESTAMP(3) NOT NULL,
    "active_to" TIMESTAMP(3),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "partner_treaty_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "leader_registry_entry" (
    "id" TEXT NOT NULL,
    "partner_id" TEXT NOT NULL,
    "branch" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "active" BOOLEAN NOT NULL DEFAULT true,
    "designated_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "designated_by" TEXT NOT NULL,

    CONSTRAINT "leader_registry_entry_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "partner_conflict" (
    "id" TEXT NOT NULL,
    "partner_id" TEXT NOT NULL,
    "linked_entity" TEXT NOT NULL,
    "type" TEXT NOT NULL,
    "description" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "partner_conflict_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "parameter" (
    "id" TEXT NOT NULL,
    "code" TEXT NOT NULL,
    "branch" TEXT,
    "value" JSONB NOT NULL,
    "version" INTEGER NOT NULL DEFAULT 1,
    "active" BOOLEAN NOT NULL DEFAULT true,
    "created_by" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "parameter_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "delay_budget" (
    "id" TEXT NOT NULL,
    "branch" TEXT NOT NULL,
    "code" TEXT NOT NULL,
    "value" INTEGER NOT NULL,
    "version" INTEGER NOT NULL DEFAULT 1,
    "active" BOOLEAN NOT NULL DEFAULT true,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "delay_budget_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "coherence_rule" (
    "id" TEXT NOT NULL,
    "code" TEXT NOT NULL,
    "expression" TEXT NOT NULL,
    "description" TEXT,
    "active" BOOLEAN NOT NULL DEFAULT true,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "coherence_rule_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "review_campaign" (
    "id" TEXT NOT NULL,
    "code" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'DRAFT',
    "scheduled_at" TIMESTAMP(3) NOT NULL,
    "completed_at" TIMESTAMP(3),
    "created_by" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "review_campaign_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "review_item" (
    "id" TEXT NOT NULL,
    "campaign_id" TEXT NOT NULL,
    "parameter_code" TEXT NOT NULL,
    "branch" TEXT,
    "decision" TEXT,
    "decided_by" TEXT,
    "decided_at" TIMESTAMP(3),

    CONSTRAINT "review_item_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "outbox_entry" (
    "id" TEXT NOT NULL,
    "event_type" TEXT NOT NULL,
    "subject" TEXT NOT NULL,
    "payload" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "published_at" TIMESTAMP(3),

    CONSTRAINT "outbox_entry_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "partner_code_key" ON "partner"("code");

-- CreateIndex
CREATE INDEX "partner_appetite_branch_category_guarantee_active_idx" ON "partner_appetite"("branch", "category", "guarantee", "active");

-- CreateIndex
CREATE UNIQUE INDEX "partner_appetite_partner_id_branch_category_guarantee_key" ON "partner_appetite"("partner_id", "branch", "category", "guarantee");

-- CreateIndex
CREATE INDEX "partner_treaty_partner_id_branch_idx" ON "partner_treaty"("partner_id", "branch");

-- CreateIndex
CREATE INDEX "leader_registry_entry_branch_category_active_idx" ON "leader_registry_entry"("branch", "category", "active");

-- CreateIndex
CREATE UNIQUE INDEX "leader_registry_entry_partner_id_branch_category_key" ON "leader_registry_entry"("partner_id", "branch", "category");

-- CreateIndex
CREATE INDEX "partner_conflict_partner_id_idx" ON "partner_conflict"("partner_id");

-- CreateIndex
CREATE INDEX "parameter_code_branch_active_idx" ON "parameter"("code", "branch", "active");

-- CreateIndex
CREATE UNIQUE INDEX "parameter_code_branch_version_key" ON "parameter"("code", "branch", "version");

-- CreateIndex
CREATE INDEX "delay_budget_branch_active_idx" ON "delay_budget"("branch", "active");

-- CreateIndex
CREATE UNIQUE INDEX "delay_budget_branch_code_version_key" ON "delay_budget"("branch", "code", "version");

-- CreateIndex
CREATE UNIQUE INDEX "coherence_rule_code_key" ON "coherence_rule"("code");

-- CreateIndex
CREATE UNIQUE INDEX "review_campaign_code_key" ON "review_campaign"("code");

-- CreateIndex
CREATE INDEX "review_item_campaign_id_idx" ON "review_item"("campaign_id");

-- CreateIndex
CREATE INDEX "outbox_entry_published_at_idx" ON "outbox_entry"("published_at");

-- AddForeignKey
ALTER TABLE "partner_appetite" ADD CONSTRAINT "partner_appetite_partner_id_fkey" FOREIGN KEY ("partner_id") REFERENCES "partner"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "partner_treaty" ADD CONSTRAINT "partner_treaty_partner_id_fkey" FOREIGN KEY ("partner_id") REFERENCES "partner"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "leader_registry_entry" ADD CONSTRAINT "leader_registry_entry_partner_id_fkey" FOREIGN KEY ("partner_id") REFERENCES "partner"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "partner_conflict" ADD CONSTRAINT "partner_conflict_partner_id_fkey" FOREIGN KEY ("partner_id") REFERENCES "partner"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "review_item" ADD CONSTRAINT "review_item_campaign_id_fkey" FOREIGN KEY ("campaign_id") REFERENCES "review_campaign"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
