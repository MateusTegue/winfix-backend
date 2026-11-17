import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1793507671583 implements MigrationInterface {
    name = 'Migration1793507671583'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TYPE "public"."servicesAppointments_status_enum" AS ENUM('Activo', 'Inactivo', 'PENDING', 'APPROVED', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED')`);
        await queryRunner.query(`CREATE TABLE "servicesAppointments" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_at" TIMESTAMP NOT NULL DEFAULT now(), "updated_at" TIMESTAMP NOT NULL DEFAULT now(), "description" text NOT NULL, "address" character varying(255) NOT NULL, "requestedDate" TIMESTAMP WITH TIME ZONE NOT NULL, "status" "public"."servicesAppointments_status_enum" NOT NULL DEFAULT 'PENDING', "adminNotes" text, "userId" uuid NOT NULL, "serviceId" uuid, CONSTRAINT "PK_8d9c59a41df0ed2f0affacc6134" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TYPE "public"."user_status_enum" RENAME TO "user_status_enum_old"`);
        await queryRunner.query(`CREATE TYPE "public"."user_status_enum" AS ENUM('Activo', 'Inactivo', 'PENDING', 'APPROVED', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED')`);
        await queryRunner.query(`ALTER TABLE "user" ALTER COLUMN "status" DROP DEFAULT`);
        await queryRunner.query(`ALTER TABLE "user" ALTER COLUMN "status" TYPE "public"."user_status_enum" USING "status"::"text"::"public"."user_status_enum"`);
        await queryRunner.query(`ALTER TABLE "user" ALTER COLUMN "status" SET DEFAULT 'Activo'`);
        await queryRunner.query(`DROP TYPE "public"."user_status_enum_old"`);
        await queryRunner.query(`ALTER TYPE "public"."services_status_enum" RENAME TO "services_status_enum_old"`);
        await queryRunner.query(`CREATE TYPE "public"."services_status_enum" AS ENUM('Activo', 'Inactivo', 'PENDING', 'APPROVED', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED')`);
        await queryRunner.query(`ALTER TABLE "services" ALTER COLUMN "status" DROP DEFAULT`);
        await queryRunner.query(`ALTER TABLE "services" ALTER COLUMN "status" TYPE "public"."services_status_enum" USING "status"::"text"::"public"."services_status_enum"`);
        await queryRunner.query(`ALTER TABLE "services" ALTER COLUMN "status" SET DEFAULT 'Activo'`);
        await queryRunner.query(`DROP TYPE "public"."services_status_enum_old"`);
        await queryRunner.query(`ALTER TABLE "servicesAppointments" ADD CONSTRAINT "FK_2d2281db516c6caffab55c1383d" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "servicesAppointments" ADD CONSTRAINT "FK_826b40b86558d83a4d0a4c1ceb9" FOREIGN KEY ("serviceId") REFERENCES "services"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "servicesAppointments" DROP CONSTRAINT "FK_826b40b86558d83a4d0a4c1ceb9"`);
        await queryRunner.query(`ALTER TABLE "servicesAppointments" DROP CONSTRAINT "FK_2d2281db516c6caffab55c1383d"`);
        await queryRunner.query(`CREATE TYPE "public"."services_status_enum_old" AS ENUM('Activo', 'Inactivo')`);
        await queryRunner.query(`ALTER TABLE "services" ALTER COLUMN "status" DROP DEFAULT`);
        await queryRunner.query(`ALTER TABLE "services" ALTER COLUMN "status" TYPE "public"."services_status_enum_old" USING "status"::"text"::"public"."services_status_enum_old"`);
        await queryRunner.query(`ALTER TABLE "services" ALTER COLUMN "status" SET DEFAULT 'Activo'`);
        await queryRunner.query(`DROP TYPE "public"."services_status_enum"`);
        await queryRunner.query(`ALTER TYPE "public"."services_status_enum_old" RENAME TO "services_status_enum"`);
        await queryRunner.query(`CREATE TYPE "public"."user_status_enum_old" AS ENUM('Activo', 'Inactivo')`);
        await queryRunner.query(`ALTER TABLE "user" ALTER COLUMN "status" DROP DEFAULT`);
        await queryRunner.query(`ALTER TABLE "user" ALTER COLUMN "status" TYPE "public"."user_status_enum_old" USING "status"::"text"::"public"."user_status_enum_old"`);
        await queryRunner.query(`ALTER TABLE "user" ALTER COLUMN "status" SET DEFAULT 'Activo'`);
        await queryRunner.query(`DROP TYPE "public"."user_status_enum"`);
        await queryRunner.query(`ALTER TYPE "public"."user_status_enum_old" RENAME TO "user_status_enum"`);
        await queryRunner.query(`DROP TABLE "servicesAppointments"`);
        await queryRunner.query(`DROP TYPE "public"."servicesAppointments_status_enum"`);
    }

}
