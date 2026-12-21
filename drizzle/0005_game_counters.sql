CREATE TABLE "game_counters" (
	"day" date NOT NULL,
	"source" text NOT NULL,
	"locale" text NOT NULL,
	"device" text NOT NULL,
	"event" text NOT NULL,
	"total" integer DEFAULT 1 NOT NULL,
	CONSTRAINT "game_counters_day_source_locale_device_event_pk" PRIMARY KEY("day","source","locale","device","event")
);
