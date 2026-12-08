-- Use a dedicated local practice database. This lab uses synthetic values.
CREATE SCHEMA IF NOT EXISTS design_lab;
CREATE TABLE IF NOT EXISTS design_lab.slot_claim (
    tenant_id text NOT NULL,
    slot_id text NOT NULL,
    buyer text NOT NULL,
    PRIMARY KEY (tenant_id, slot_id)
);
