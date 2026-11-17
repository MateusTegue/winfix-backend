import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1792893518921 implements MigrationInterface {
    name = 'Migration1792893518921'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TYPE "public"."services_category_enum" AS ENUM('INTERNET_WIFI', 'NETWORK_CABLING', 'TV_COAXIAL', 'DEVICE_CONFIGURATION', 'GENERAL_SUPPORT')`);
        await queryRunner.query(`CREATE TYPE "public"."services_pricingtype_enum" AS ENUM('FIXED', 'QUOTE')`);
        await queryRunner.query(`CREATE TYPE "public"."services_status_enum" AS ENUM('Activo', 'Inactivo')`);
        await queryRunner.query(`CREATE TABLE "services" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_at" TIMESTAMP NOT NULL DEFAULT now(), "updated_at" TIMESTAMP NOT NULL DEFAULT now(), "name" character varying(120) NOT NULL, "slug" character varying(140) NOT NULL, "description" text NOT NULL, "category" "public"."services_category_enum" NOT NULL, "imageUrl" character varying, "icon" character varying, "pricingType" "public"."services_pricingtype_enum" NOT NULL, "price" numeric(12,2), "currency" character varying(3) NOT NULL DEFAULT 'COP', "status" "public"."services_status_enum" NOT NULL DEFAULT 'Activo', "createdById" uuid, "updatedById" uuid, CONSTRAINT "UQ_02cf0d0f46e11d22d952f623670" UNIQUE ("slug"), CONSTRAINT "PK_ba2d347a3168a296416c6c5ccb2" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "services" ADD CONSTRAINT "FK_82587938299a04adef7aa22082f" FOREIGN KEY ("createdById") REFERENCES "user"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "services" ADD CONSTRAINT "FK_efa99743a3edcbad4a6ce3a17a0" FOREIGN KEY ("updatedById") REFERENCES "user"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "services" DROP CONSTRAINT "FK_efa99743a3edcbad4a6ce3a17a0"`);
        await queryRunner.query(`ALTER TABLE "services" DROP CONSTRAINT "FK_82587938299a04adef7aa22082f"`);
        await queryRunner.query(`DROP TABLE "services"`);
        await queryRunner.query(`DROP TYPE "public"."services_status_enum"`);
        await queryRunner.query(`DROP TYPE "public"."services_pricingtype_enum"`);
        await queryRunner.query(`DROP TYPE "public"."services_category_enum"`);
    }

}
