/*
  Warnings:

  - Added the required column `updateAt` to the `ClickLog` table without a default value. This is not possible if the table is not empty.

*/
-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_ClickLog" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "linkId" TEXT NOT NULL,
    "referrer" TEXT,
    "userAgent" TEXT,
    "timestamp" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updateAt" DATETIME NOT NULL,
    CONSTRAINT "ClickLog_linkId_fkey" FOREIGN KEY ("linkId") REFERENCES "Link" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);
INSERT INTO "new_ClickLog" ("id", "linkId", "referrer", "timestamp", "userAgent") SELECT "id", "linkId", "referrer", "timestamp", "userAgent" FROM "ClickLog";
DROP TABLE "ClickLog";
ALTER TABLE "new_ClickLog" RENAME TO "ClickLog";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
