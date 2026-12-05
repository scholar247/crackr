ALTER TABLE `questions` ADD `source_year` smallint;--> statement-breakpoint
ALTER TABLE `questions` ADD `source_paper_id` varchar(36);--> statement-breakpoint
ALTER TABLE `questions` ADD `source_question_no` smallint;--> statement-breakpoint
ALTER TABLE `questions` ADD CONSTRAINT `questions_source_paper_id_sample_papers_id_fk` FOREIGN KEY (`source_paper_id`) REFERENCES `sample_papers`(`id`) ON DELETE set null ON UPDATE no action;--> statement-breakpoint
CREATE INDEX `questions_source_year_idx` ON `questions` (`source_year`);