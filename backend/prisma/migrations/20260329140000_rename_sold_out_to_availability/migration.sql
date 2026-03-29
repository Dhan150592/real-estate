-- Rename soldOut to availability and invert semantics:
-- old soldOut true (sold) -> availability false; old false (listed) -> availability true
ALTER TABLE "Property" RENAME COLUMN "soldOut" TO "availability";
UPDATE "Property" SET "availability" = NOT "availability";
ALTER TABLE "Property" ALTER COLUMN "availability" SET DEFAULT true;
