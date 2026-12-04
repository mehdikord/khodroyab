-- Users: optional province / city (customers filter ads by the seller's location).
ALTER TABLE `users` ADD COLUMN `city_id` INTEGER UNSIGNED NULL,
    ADD COLUMN `province_id` INTEGER UNSIGNED NULL;

-- CreateTable: optional values of the ad-form options on a buy ad.
CREATE TABLE `user_buy_ad_options` (
    `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    `buy_ad_id` BIGINT UNSIGNED NOT NULL,
    `option_id` BIGINT UNSIGNED NOT NULL,
    `option_item_id` BIGINT UNSIGNED NULL,
    `val` VARCHAR(255) NULL,
    `created_at` TIMESTAMP(0) NOT NULL DEFAULT CURRENT_TIMESTAMP(0),
    `updated_at` TIMESTAMP(0) NOT NULL,

    INDEX `user_buy_ad_options_buy_ad_id_idx`(`buy_ad_id`),
    INDEX `user_buy_ad_options_option_id_idx`(`option_id`),
    INDEX `user_buy_ad_options_option_item_id_idx`(`option_item_id`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateIndex
CREATE INDEX `users_province_id_idx` ON `users`(`province_id`);

-- CreateIndex
CREATE INDEX `users_city_id_idx` ON `users`(`city_id`);

-- AddForeignKey
ALTER TABLE `users` ADD CONSTRAINT `users_province_id_fkey` FOREIGN KEY (`province_id`) REFERENCES `provinces`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `users` ADD CONSTRAINT `users_city_id_fkey` FOREIGN KEY (`city_id`) REFERENCES `cities`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `user_buy_ad_options` ADD CONSTRAINT `user_buy_ad_options_buy_ad_id_fkey` FOREIGN KEY (`buy_ad_id`) REFERENCES `user_buy_ads`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `user_buy_ad_options` ADD CONSTRAINT `user_buy_ad_options_option_id_fkey` FOREIGN KEY (`option_id`) REFERENCES `options`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `user_buy_ad_options` ADD CONSTRAINT `user_buy_ad_options_option_item_id_fkey` FOREIGN KEY (`option_item_id`) REFERENCES `option_items`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
