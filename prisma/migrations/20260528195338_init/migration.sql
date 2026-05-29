-- CreateTable
CREATE TABLE "Driver" (
    "id" UUID NOT NULL,
    "fullName" TEXT NOT NULL,
    "address" TEXT NOT NULL,
    "idCard" TEXT NOT NULL,
    "dateIn" TEXT,
    "dateEnd" TEXT,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "status" TEXT NOT NULL DEFAULT 'DISPONIBLE',

    CONSTRAINT "Driver_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Driver_idCard_key" ON "Driver"("idCard");

-- CreateIndex
CREATE UNIQUE INDEX "Driver_dateIn_key" ON "Driver"("dateIn");

-- CreateIndex
CREATE UNIQUE INDEX "Driver_dateEnd_key" ON "Driver"("dateEnd");
