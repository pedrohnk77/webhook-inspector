CREATE TABLE "webhooks" (
	"id" text PRIMARY KEY DEFAULT '019b05bb-b382-7187-a6c6-e5935d3a2fc8' NOT NULL,
	"method" text NOT NULL,
	"pathname" text NOT NULL,
	"ip" text NOT NULL,
	"status_code" integer DEFAULT 200 NOT NULL,
	"content_type" text,
	"content_length" integer,
	"query_params" jsonb,
	"headers" jsonb NOT NULL,
	"body" text,
	"created_at" timestamp DEFAULT now() NOT NULL
);
