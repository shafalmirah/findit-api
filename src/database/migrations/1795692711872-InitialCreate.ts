import { MigrationInterface, QueryRunner } from "typeorm";

export class InitialCreate1795692711872 implements MigrationInterface {
    name = 'InitialCreate1795692711872'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TYPE "findit"."users_role_enum" AS ENUM('STUDENT', 'ADMIN')`);
        await queryRunner.query(`CREATE TABLE "findit"."users" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "name" character varying NOT NULL, "email" character varying NOT NULL, "password" character varying NOT NULL, "role" "findit"."users_role_enum" NOT NULL DEFAULT 'STUDENT', "created_at" TIMESTAMP NOT NULL DEFAULT now(), "updated_at" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "UQ_97672ac88f789774dd47f7c8be3" UNIQUE ("email"), CONSTRAINT "PK_a3ffb1c0c8416b9fc6f907b7433" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "findit"."categories" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "name" character varying NOT NULL, "created_at" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "UQ_8b0be371d28245da6e4f4b61878" UNIQUE ("name"), CONSTRAINT "PK_24dbc6126a28ff948da33e97d3b" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TYPE "findit"."items_type_enum" AS ENUM('LOST', 'FOUND')`);
        await queryRunner.query(`CREATE TYPE "findit"."items_status_enum" AS ENUM('ACTIVE', 'WAITING_HANDOVER', 'STORED', 'RETURNED', 'CLOSED')`);
        await queryRunner.query(`CREATE TABLE "findit"."items" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "name" character varying NOT NULL, "description" text NOT NULL, "type" "findit"."items_type_enum" NOT NULL, "status" "findit"."items_status_enum" NOT NULL DEFAULT 'ACTIVE', "location" character varying NOT NULL, "incident_date" date NOT NULL, "photo_url" character varying, "created_at" TIMESTAMP NOT NULL DEFAULT now(), "updated_at" TIMESTAMP NOT NULL DEFAULT now(), "user_id" uuid NOT NULL, "category_id" uuid NOT NULL, CONSTRAINT "PK_ba5885359424c15ca6b9e79bcf6" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TYPE "findit"."claims_status_enum" AS ENUM('PENDING', 'APPROVED', 'REJECTED')`);
        await queryRunner.query(`CREATE TABLE "findit"."claims" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "description" text NOT NULL, "status" "findit"."claims_status_enum" NOT NULL DEFAULT 'PENDING', "created_at" TIMESTAMP NOT NULL DEFAULT now(), "updated_at" TIMESTAMP NOT NULL DEFAULT now(), "item_id" uuid NOT NULL, "user_id" uuid NOT NULL, "reviewed_by" uuid, CONSTRAINT "PK_96c91970c0dcb2f69fdccd0a698" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "findit"."items" ADD CONSTRAINT "FK_3b934e62fb52bac909e0ddf5422" FOREIGN KEY ("user_id") REFERENCES "findit"."users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "findit"."items" ADD CONSTRAINT "FK_0c4aa809ddf5b0c6ca45d8a8e80" FOREIGN KEY ("category_id") REFERENCES "findit"."categories"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "findit"."claims" ADD CONSTRAINT "FK_883b102a389ac1a792063a1a65f" FOREIGN KEY ("item_id") REFERENCES "findit"."items"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "findit"."claims" ADD CONSTRAINT "FK_6b6d7ad7d8c3982b44194fd542c" FOREIGN KEY ("user_id") REFERENCES "findit"."users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "findit"."claims" ADD CONSTRAINT "FK_6c5e93ffaf645b7d0e6b439876b" FOREIGN KEY ("reviewed_by") REFERENCES "findit"."users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "findit"."claims" DROP CONSTRAINT "FK_6c5e93ffaf645b7d0e6b439876b"`);
        await queryRunner.query(`ALTER TABLE "findit"."claims" DROP CONSTRAINT "FK_6b6d7ad7d8c3982b44194fd542c"`);
        await queryRunner.query(`ALTER TABLE "findit"."claims" DROP CONSTRAINT "FK_883b102a389ac1a792063a1a65f"`);
        await queryRunner.query(`ALTER TABLE "findit"."items" DROP CONSTRAINT "FK_0c4aa809ddf5b0c6ca45d8a8e80"`);
        await queryRunner.query(`ALTER TABLE "findit"."items" DROP CONSTRAINT "FK_3b934e62fb52bac909e0ddf5422"`);
        await queryRunner.query(`DROP TABLE "findit"."claims"`);
        await queryRunner.query(`DROP TYPE "findit"."claims_status_enum"`);
        await queryRunner.query(`DROP TABLE "findit"."items"`);
        await queryRunner.query(`DROP TYPE "findit"."items_status_enum"`);
        await queryRunner.query(`DROP TYPE "findit"."items_type_enum"`);
        await queryRunner.query(`DROP TABLE "findit"."categories"`);
        await queryRunner.query(`DROP TABLE "findit"."users"`);
        await queryRunner.query(`DROP TYPE "findit"."users_role_enum"`);
    }

}
