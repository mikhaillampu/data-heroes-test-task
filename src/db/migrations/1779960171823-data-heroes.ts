import { MigrationInterface, QueryRunner } from "typeorm";

export class DataHeroes1779960171823 implements MigrationInterface {
  name = 'DataHeroes1779960171823';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`CREATE TABLE "global_deny_policy" ("uuid" uuid NOT NULL DEFAULT uuid_generate_v4(), "notificationTypeUuid" uuid NOT NULL, "region" character varying NOT NULL, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "PK_ce0324583615ee03801749596f7" PRIMARY KEY ("uuid"))`);
    await queryRunner.query(`CREATE UNIQUE INDEX "notification_type_region_idx" ON "global_deny_policy"  ("notificationTypeUuid", "region") `);
    await queryRunner.query(`CREATE TABLE "notification_type" ("uuid" uuid NOT NULL DEFAULT uuid_generate_v4(), "title" character varying NOT NULL, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "PK_2c1a86f694ea01f5d9f603cc80e" PRIMARY KEY ("uuid"))`);
    await queryRunner.query(`CREATE UNIQUE INDEX "IDX_86219311a249375d2a94976db4" ON "notification_type"  ("title") `);
    await queryRunner.query(`CREATE TABLE "user_settings" ("uuid" uuid NOT NULL DEFAULT uuid_generate_v4(), "userUuid" uuid NOT NULL, "settingUuid" uuid NOT NULL, "allowed" boolean NOT NULL, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "PK_a293a4a27ec37370f849576673c" PRIMARY KEY ("uuid"))`);
    await queryRunner.query(`CREATE TABLE "user" ("uuid" uuid NOT NULL DEFAULT uuid_generate_v4(), "name" character varying(32) NOT NULL, "email" character varying(48) NOT NULL, "passHash" character varying(64) NOT NULL, "passSalt" character varying(32) NOT NULL, "timezone" character varying NOT NULL, "quietFrom" integer, "quietTo" integer, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "PK_a95e949168be7b7ece1a2382fed" PRIMARY KEY ("uuid"))`);
    await queryRunner.query(`CREATE UNIQUE INDEX "IDX_e12875dfb3b1d92d7d7c5377e2" ON "user"  ("email") `);
    await queryRunner.query(`CREATE TABLE "settings" ("uuid" uuid NOT NULL DEFAULT uuid_generate_v4(), "channelUuid" uuid NOT NULL, "notificationTypeUuid" uuid NOT NULL, "allowed" boolean NOT NULL, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "PK_4ede76208970cde9dc26f4a4f87" PRIMARY KEY ("uuid"))`);
    await queryRunner.query(`CREATE TABLE "channel" ("uuid" uuid NOT NULL DEFAULT uuid_generate_v4(), "title" character varying NOT NULL, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "PK_179d69391599d8964e30d7c4985" PRIMARY KEY ("uuid"))`);
    await queryRunner.query(`CREATE UNIQUE INDEX "IDX_5577bed8fb22d8661602fafd09" ON "channel"  ("title") `);
    await queryRunner.query(`ALTER TABLE "global_deny_policy" ADD CONSTRAINT "FK_cf5a5fd68c131a0b4901afe94ea" FOREIGN KEY ("notificationTypeUuid") REFERENCES "notification_type"("uuid") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    await queryRunner.query(`ALTER TABLE "user_settings" ADD CONSTRAINT "FK_6f1198d58ae2d9321871441ec02" FOREIGN KEY ("userUuid") REFERENCES "user"("uuid") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    await queryRunner.query(`ALTER TABLE "user_settings" ADD CONSTRAINT "FK_ec03e1ddef8336aa615bb0c0141" FOREIGN KEY ("settingUuid") REFERENCES "settings"("uuid") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    await queryRunner.query(`CREATE UNIQUE INDEX "user_setting_setting_idx" ON "user_settings"  ("userUuid", "settingUuid") `);
    await queryRunner.query(`ALTER TABLE "settings" ADD CONSTRAINT "FK_a3ed35dc3f68548ce9e21201f9c" FOREIGN KEY ("channelUuid") REFERENCES "channel"("uuid") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    await queryRunner.query(`ALTER TABLE "settings" ADD CONSTRAINT "FK_c229834c48e3e86d707efd6bd0b" FOREIGN KEY ("notificationTypeUuid") REFERENCES "notification_type"("uuid") ON DELETE NO ACTION ON UPDATE NO ACTION`);

    await queryRunner.query(`
        INSERT INTO channel(title)
        VALUES ('SMS'), ('EMAIL'), ('PHONE'), ('PUSH');
      `);

    await queryRunner.query(`
        INSERT INTO "notification_type"(title)
        VALUES ('MARKETING'), ('TRANSACTION'), ('INFO');
      `);

    await queryRunner.query(`
        INSERT INTO settings ("channelUuid", "notificationTypeUuid", allowed)
        SELECT
          c.uuid,
          nt.uuid,
          CASE WHEN RANDOM() < 0.5 THEN TRUE ELSE FALSE END as allowed
        FROM channel c
        CROSS JOIN notification_type nt;
      `);

    await queryRunner.query(`
      INSERT INTO "global_deny_policy" ("notificationTypeUuid", region)
      VALUES
        ((SELECT uuid FROM "notification_type" ORDER BY RANDOM() LIMIT 1), 'EU'),
        ((SELECT uuid FROM "notification_type" ORDER BY RANDOM() LIMIT 1), 'GB'),
        ((SELECT uuid FROM "notification_type" ORDER BY RANDOM() LIMIT 1), 'US'),
        ((SELECT uuid FROM "notification_type" ORDER BY RANDOM() LIMIT 1), 'AU'),
        ((SELECT uuid FROM "notification_type" ORDER BY RANDOM() LIMIT 1), 'RU'),
        ((SELECT uuid FROM "notification_type" ORDER BY RANDOM() LIMIT 1), 'KZ');
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "settings" DROP CONSTRAINT "FK_c229834c48e3e86d707efd6bd0b"`);
    await queryRunner.query(`ALTER TABLE "settings" DROP CONSTRAINT "FK_a3ed35dc3f68548ce9e21201f9c"`);
    await queryRunner.query(`ALTER TABLE "user_settings" DROP CONSTRAINT "FK_ec03e1ddef8336aa615bb0c0141"`);
    await queryRunner.query(`ALTER TABLE "user_settings" DROP CONSTRAINT "FK_6f1198d58ae2d9321871441ec02"`);
    await queryRunner.query(`ALTER TABLE "global_deny_policy" DROP CONSTRAINT "FK_cf5a5fd68c131a0b4901afe94ea"`);
    await queryRunner.query(`DROP INDEX "public"."IDX_5577bed8fb22d8661602fafd09"`);
    await queryRunner.query(`DROP TABLE "channel"`);
    await queryRunner.query(`DROP TABLE "settings"`);
    await queryRunner.query(`DROP INDEX "public"."IDX_e12875dfb3b1d92d7d7c5377e2"`);
    await queryRunner.query(`DROP TABLE "user"`);
    await queryRunner.query(`DROP TABLE "user_settings"`);
    await queryRunner.query(`DROP INDEX "public"."IDX_86219311a249375d2a94976db4"`);
    await queryRunner.query(`DROP TABLE "notification_type"`);
    await queryRunner.query(`DROP INDEX "public"."notification_type_region_idx"`);
    await queryRunner.query(`DROP TABLE "global_deny_policy"`);
  }

}
