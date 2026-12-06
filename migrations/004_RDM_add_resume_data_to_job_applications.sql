-- Migration: migrations/004_RDM_add_resume_data_to_job_applications.sql
-- Description: Store uploaded resume binary in database for read-only serverless environments
-- Author: RDM

ALTER TABLE job_applications
ADD COLUMN IF NOT EXISTS resume_data BYTEA;
