-- AlterTable
ALTER TABLE `Item` ADD PRIMARY KEY (`id`);

-- DropIndex
DROP INDEX `Item_id_key` ON `Item`;
