# Supabase Schema (Live Introspection)

## auth.audit_log_entries

### Columns
| name | type | nullable | default |
|------|------|----------|---------|
| instance_id | uuid | YES |  |
| id | uuid | NO |  |
| payload | json | YES |  |
| created_at | timestamp with time zone | YES |  |
| ip_address | character varying | NO | ''::character varying |

### Indexes
- audit_log_entries_pkey: CREATE UNIQUE INDEX audit_log_entries_pkey ON auth.audit_log_entries USING btree (id)
- audit_logs_instance_id_idx: CREATE INDEX audit_logs_instance_id_idx ON auth.audit_log_entries USING btree (instance_id)

## auth.flow_state

### Columns
| name | type | nullable | default |
|------|------|----------|---------|
| id | uuid | NO |  |
| user_id | uuid | YES |  |
| auth_code | text | NO |  |
| code_challenge_method | USER-DEFINED | NO |  |
| code_challenge | text | NO |  |
| provider_type | text | NO |  |
| provider_access_token | text | YES |  |
| provider_refresh_token | text | YES |  |
| created_at | timestamp with time zone | YES |  |
| updated_at | timestamp with time zone | YES |  |
| authentication_method | text | NO |  |
| auth_code_issued_at | timestamp with time zone | YES |  |

### Indexes
- flow_state_pkey: CREATE UNIQUE INDEX flow_state_pkey ON auth.flow_state USING btree (id)
- flow_state_created_at_idx: CREATE INDEX flow_state_created_at_idx ON auth.flow_state USING btree (created_at DESC)
- idx_auth_code: CREATE INDEX idx_auth_code ON auth.flow_state USING btree (auth_code)
- idx_user_id_auth_method: CREATE INDEX idx_user_id_auth_method ON auth.flow_state USING btree (user_id, authentication_method)

## auth.identities

### Columns
| name | type | nullable | default |
|------|------|----------|---------|
| provider_id | text | NO |  |
| user_id | uuid | NO |  |
| identity_data | jsonb | NO |  |
| provider | text | NO |  |
| last_sign_in_at | timestamp with time zone | YES |  |
| created_at | timestamp with time zone | YES |  |
| updated_at | timestamp with time zone | YES |  |
| email | text | YES |  |
| id | uuid | NO | gen_random_uuid() |

### Indexes
- identities_pkey: CREATE UNIQUE INDEX identities_pkey ON auth.identities USING btree (id)
- identities_provider_id_provider_unique: CREATE UNIQUE INDEX identities_provider_id_provider_unique ON auth.identities USING btree (provider_id, provider)
- identities_email_idx: CREATE INDEX identities_email_idx ON auth.identities USING btree (email text_pattern_ops)
- identities_user_id_idx: CREATE INDEX identities_user_id_idx ON auth.identities USING btree (user_id)

## auth.instances

### Columns
| name | type | nullable | default |
|------|------|----------|---------|
| id | uuid | NO |  |
| uuid | uuid | YES |  |
| raw_base_config | text | YES |  |
| created_at | timestamp with time zone | YES |  |
| updated_at | timestamp with time zone | YES |  |

### Indexes
- instances_pkey: CREATE UNIQUE INDEX instances_pkey ON auth.instances USING btree (id)

## auth.mfa_amr_claims

### Columns
| name | type | nullable | default |
|------|------|----------|---------|
| session_id | uuid | NO |  |
| created_at | timestamp with time zone | NO |  |
| updated_at | timestamp with time zone | NO |  |
| authentication_method | text | NO |  |
| id | uuid | NO |  |

### Indexes
- amr_id_pk: CREATE UNIQUE INDEX amr_id_pk ON auth.mfa_amr_claims USING btree (id)
- mfa_amr_claims_session_id_authentication_method_pkey: CREATE UNIQUE INDEX mfa_amr_claims_session_id_authentication_method_pkey ON auth.mfa_amr_claims USING btree (session_id, authentication_method)

## auth.mfa_challenges

### Columns
| name | type | nullable | default |
|------|------|----------|---------|
| id | uuid | NO |  |
| factor_id | uuid | NO |  |
| created_at | timestamp with time zone | NO |  |
| verified_at | timestamp with time zone | YES |  |
| ip_address | inet | NO |  |
| otp_code | text | YES |  |
| web_authn_session_data | jsonb | YES |  |

### Indexes
- mfa_challenges_pkey: CREATE UNIQUE INDEX mfa_challenges_pkey ON auth.mfa_challenges USING btree (id)
- mfa_challenge_created_at_idx: CREATE INDEX mfa_challenge_created_at_idx ON auth.mfa_challenges USING btree (created_at DESC)

## auth.mfa_factors

### Columns
| name | type | nullable | default |
|------|------|----------|---------|
| id | uuid | NO |  |
| user_id | uuid | NO |  |
| friendly_name | text | YES |  |
| factor_type | USER-DEFINED | NO |  |
| status | USER-DEFINED | NO |  |
| created_at | timestamp with time zone | NO |  |
| updated_at | timestamp with time zone | NO |  |
| secret | text | YES |  |
| phone | text | YES |  |
| last_challenged_at | timestamp with time zone | YES |  |
| web_authn_credential | jsonb | YES |  |
| web_authn_aaguid | uuid | YES |  |

### Indexes
- mfa_factors_last_challenged_at_key: CREATE UNIQUE INDEX mfa_factors_last_challenged_at_key ON auth.mfa_factors USING btree (last_challenged_at)
- mfa_factors_pkey: CREATE UNIQUE INDEX mfa_factors_pkey ON auth.mfa_factors USING btree (id)
- factor_id_created_at_idx: CREATE INDEX factor_id_created_at_idx ON auth.mfa_factors USING btree (user_id, created_at)
- mfa_factors_user_friendly_name_unique: CREATE UNIQUE INDEX mfa_factors_user_friendly_name_unique ON auth.mfa_factors USING btree (friendly_name, user_id) WHERE (TRIM(BOTH FROM friendly_name) <> ''::text)
- mfa_factors_user_id_idx: CREATE INDEX mfa_factors_user_id_idx ON auth.mfa_factors USING btree (user_id)
- unique_phone_factor_per_user: CREATE UNIQUE INDEX unique_phone_factor_per_user ON auth.mfa_factors USING btree (user_id, phone)

## auth.one_time_tokens

### Columns
| name | type | nullable | default |
|------|------|----------|---------|
| id | uuid | NO |  |
| user_id | uuid | NO |  |
| token_type | USER-DEFINED | NO |  |
| token_hash | text | NO |  |
| relates_to | text | NO |  |
| created_at | timestamp without time zone | NO | now() |
| updated_at | timestamp without time zone | NO | now() |

### Indexes
- one_time_tokens_pkey: CREATE UNIQUE INDEX one_time_tokens_pkey ON auth.one_time_tokens USING btree (id)
- one_time_tokens_relates_to_hash_idx: CREATE INDEX one_time_tokens_relates_to_hash_idx ON auth.one_time_tokens USING hash (relates_to)
- one_time_tokens_token_hash_hash_idx: CREATE INDEX one_time_tokens_token_hash_hash_idx ON auth.one_time_tokens USING hash (token_hash)
- one_time_tokens_user_id_token_type_key: CREATE UNIQUE INDEX one_time_tokens_user_id_token_type_key ON auth.one_time_tokens USING btree (user_id, token_type)

## auth.refresh_tokens

### Columns
| name | type | nullable | default |
|------|------|----------|---------|
| instance_id | uuid | YES |  |
| id | bigint | NO | nextval('auth.refresh_tokens_id_seq'::regclass) |
| token | character varying | YES |  |
| user_id | character varying | YES |  |
| revoked | boolean | YES |  |
| created_at | timestamp with time zone | YES |  |
| updated_at | timestamp with time zone | YES |  |
| parent | character varying | YES |  |
| session_id | uuid | YES |  |

### Indexes
- refresh_tokens_pkey: CREATE UNIQUE INDEX refresh_tokens_pkey ON auth.refresh_tokens USING btree (id)
- refresh_tokens_token_unique: CREATE UNIQUE INDEX refresh_tokens_token_unique ON auth.refresh_tokens USING btree (token)
- refresh_tokens_instance_id_idx: CREATE INDEX refresh_tokens_instance_id_idx ON auth.refresh_tokens USING btree (instance_id)
- refresh_tokens_instance_id_user_id_idx: CREATE INDEX refresh_tokens_instance_id_user_id_idx ON auth.refresh_tokens USING btree (instance_id, user_id)
- refresh_tokens_parent_idx: CREATE INDEX refresh_tokens_parent_idx ON auth.refresh_tokens USING btree (parent)
- refresh_tokens_session_id_revoked_idx: CREATE INDEX refresh_tokens_session_id_revoked_idx ON auth.refresh_tokens USING btree (session_id, revoked)
- refresh_tokens_updated_at_idx: CREATE INDEX refresh_tokens_updated_at_idx ON auth.refresh_tokens USING btree (updated_at DESC)

## auth.saml_providers

### Columns
| name | type | nullable | default |
|------|------|----------|---------|
| id | uuid | NO |  |
| sso_provider_id | uuid | NO |  |
| entity_id | text | NO |  |
| metadata_xml | text | NO |  |
| metadata_url | text | YES |  |
| attribute_mapping | jsonb | YES |  |
| created_at | timestamp with time zone | YES |  |
| updated_at | timestamp with time zone | YES |  |
| name_id_format | text | YES |  |

### Indexes
- saml_providers_entity_id_key: CREATE UNIQUE INDEX saml_providers_entity_id_key ON auth.saml_providers USING btree (entity_id)
- saml_providers_pkey: CREATE UNIQUE INDEX saml_providers_pkey ON auth.saml_providers USING btree (id)
- saml_providers_sso_provider_id_idx: CREATE INDEX saml_providers_sso_provider_id_idx ON auth.saml_providers USING btree (sso_provider_id)

## auth.saml_relay_states

### Columns
| name | type | nullable | default |
|------|------|----------|---------|
| id | uuid | NO |  |
| sso_provider_id | uuid | NO |  |
| request_id | text | NO |  |
| for_email | text | YES |  |
| redirect_to | text | YES |  |
| created_at | timestamp with time zone | YES |  |
| updated_at | timestamp with time zone | YES |  |
| flow_state_id | uuid | YES |  |

### Indexes
- saml_relay_states_pkey: CREATE UNIQUE INDEX saml_relay_states_pkey ON auth.saml_relay_states USING btree (id)
- saml_relay_states_created_at_idx: CREATE INDEX saml_relay_states_created_at_idx ON auth.saml_relay_states USING btree (created_at DESC)
- saml_relay_states_for_email_idx: CREATE INDEX saml_relay_states_for_email_idx ON auth.saml_relay_states USING btree (for_email)
- saml_relay_states_sso_provider_id_idx: CREATE INDEX saml_relay_states_sso_provider_id_idx ON auth.saml_relay_states USING btree (sso_provider_id)

## auth.schema_migrations

### Columns
| name | type | nullable | default |
|------|------|----------|---------|
| version | character varying | NO |  |

### Indexes
- schema_migrations_pkey: CREATE UNIQUE INDEX schema_migrations_pkey ON auth.schema_migrations USING btree (version)

## auth.sessions

### Columns
| name | type | nullable | default |
|------|------|----------|---------|
| id | uuid | NO |  |
| user_id | uuid | NO |  |
| created_at | timestamp with time zone | YES |  |
| updated_at | timestamp with time zone | YES |  |
| factor_id | uuid | YES |  |
| aal | USER-DEFINED | YES |  |
| not_after | timestamp with time zone | YES |  |
| refreshed_at | timestamp without time zone | YES |  |
| user_agent | text | YES |  |
| ip | inet | YES |  |
| tag | text | YES |  |

### Indexes
- sessions_pkey: CREATE UNIQUE INDEX sessions_pkey ON auth.sessions USING btree (id)
- sessions_not_after_idx: CREATE INDEX sessions_not_after_idx ON auth.sessions USING btree (not_after DESC)
- sessions_user_id_idx: CREATE INDEX sessions_user_id_idx ON auth.sessions USING btree (user_id)
- user_id_created_at_idx: CREATE INDEX user_id_created_at_idx ON auth.sessions USING btree (user_id, created_at)

## auth.sso_domains

### Columns
| name | type | nullable | default |
|------|------|----------|---------|
| id | uuid | NO |  |
| sso_provider_id | uuid | NO |  |
| domain | text | NO |  |
| created_at | timestamp with time zone | YES |  |
| updated_at | timestamp with time zone | YES |  |

### Indexes
- sso_domains_pkey: CREATE UNIQUE INDEX sso_domains_pkey ON auth.sso_domains USING btree (id)
- sso_domains_domain_idx: CREATE UNIQUE INDEX sso_domains_domain_idx ON auth.sso_domains USING btree (lower(domain))
- sso_domains_sso_provider_id_idx: CREATE INDEX sso_domains_sso_provider_id_idx ON auth.sso_domains USING btree (sso_provider_id)

## auth.sso_providers

### Columns
| name | type | nullable | default |
|------|------|----------|---------|
| id | uuid | NO |  |
| resource_id | text | YES |  |
| created_at | timestamp with time zone | YES |  |
| updated_at | timestamp with time zone | YES |  |
| disabled | boolean | YES |  |

### Indexes
- sso_providers_pkey: CREATE UNIQUE INDEX sso_providers_pkey ON auth.sso_providers USING btree (id)
- sso_providers_resource_id_idx: CREATE UNIQUE INDEX sso_providers_resource_id_idx ON auth.sso_providers USING btree (lower(resource_id))
- sso_providers_resource_id_pattern_idx: CREATE INDEX sso_providers_resource_id_pattern_idx ON auth.sso_providers USING btree (resource_id text_pattern_ops)

## auth.users

### Columns
| name | type | nullable | default |
|------|------|----------|---------|
| instance_id | uuid | YES |  |
| id | uuid | NO |  |
| aud | character varying | YES |  |
| role | character varying | YES |  |
| email | character varying | YES |  |
| encrypted_password | character varying | YES |  |
| email_confirmed_at | timestamp with time zone | YES |  |
| invited_at | timestamp with time zone | YES |  |
| confirmation_token | character varying | YES |  |
| confirmation_sent_at | timestamp with time zone | YES |  |
| recovery_token | character varying | YES |  |
| recovery_sent_at | timestamp with time zone | YES |  |
| email_change_token_new | character varying | YES |  |
| email_change | character varying | YES |  |
| email_change_sent_at | timestamp with time zone | YES |  |
| last_sign_in_at | timestamp with time zone | YES |  |
| raw_app_meta_data | jsonb | YES |  |
| raw_user_meta_data | jsonb | YES |  |
| is_super_admin | boolean | YES |  |
| created_at | timestamp with time zone | YES |  |
| updated_at | timestamp with time zone | YES |  |
| phone | text | YES | NULL::character varying |
| phone_confirmed_at | timestamp with time zone | YES |  |
| phone_change | text | YES | ''::character varying |
| phone_change_token | character varying | YES | ''::character varying |
| phone_change_sent_at | timestamp with time zone | YES |  |
| confirmed_at | timestamp with time zone | YES |  |
| email_change_token_current | character varying | YES | ''::character varying |
| email_change_confirm_status | smallint | YES | 0 |
| banned_until | timestamp with time zone | YES |  |
| reauthentication_token | character varying | YES | ''::character varying |
| reauthentication_sent_at | timestamp with time zone | YES |  |
| is_sso_user | boolean | NO | false |
| deleted_at | timestamp with time zone | YES |  |
| is_anonymous | boolean | NO | false |

### Indexes
- users_phone_key: CREATE UNIQUE INDEX users_phone_key ON auth.users USING btree (phone)
- users_pkey: CREATE UNIQUE INDEX users_pkey ON auth.users USING btree (id)
- confirmation_token_idx: CREATE UNIQUE INDEX confirmation_token_idx ON auth.users USING btree (confirmation_token) WHERE ((confirmation_token)::text !~ '^[0-9 ]*$'::text)
- email_change_token_current_idx: CREATE UNIQUE INDEX email_change_token_current_idx ON auth.users USING btree (email_change_token_current) WHERE ((email_change_token_current)::text !~ '^[0-9 ]*$'::text)
- email_change_token_new_idx: CREATE UNIQUE INDEX email_change_token_new_idx ON auth.users USING btree (email_change_token_new) WHERE ((email_change_token_new)::text !~ '^[0-9 ]*$'::text)
- reauthentication_token_idx: CREATE UNIQUE INDEX reauthentication_token_idx ON auth.users USING btree (reauthentication_token) WHERE ((reauthentication_token)::text !~ '^[0-9 ]*$'::text)
- recovery_token_idx: CREATE UNIQUE INDEX recovery_token_idx ON auth.users USING btree (recovery_token) WHERE ((recovery_token)::text !~ '^[0-9 ]*$'::text)
- users_email_partial_key: CREATE UNIQUE INDEX users_email_partial_key ON auth.users USING btree (email) WHERE (is_sso_user = false)
- users_instance_id_email_idx: CREATE INDEX users_instance_id_email_idx ON auth.users USING btree (instance_id, lower((email)::text))
- users_instance_id_idx: CREATE INDEX users_instance_id_idx ON auth.users USING btree (instance_id)
- users_is_anonymous_idx: CREATE INDEX users_is_anonymous_idx ON auth.users USING btree (is_anonymous)

## extensions.pg_stat_statements

### Columns
| name | type | nullable | default |
|------|------|----------|---------|
| userid | oid | YES |  |
| dbid | oid | YES |  |
| toplevel | boolean | YES |  |
| queryid | bigint | YES |  |
| query | text | YES |  |
| plans | bigint | YES |  |
| total_plan_time | double precision | YES |  |
| min_plan_time | double precision | YES |  |
| max_plan_time | double precision | YES |  |
| mean_plan_time | double precision | YES |  |
| stddev_plan_time | double precision | YES |  |
| calls | bigint | YES |  |
| total_exec_time | double precision | YES |  |
| min_exec_time | double precision | YES |  |
| max_exec_time | double precision | YES |  |
| mean_exec_time | double precision | YES |  |
| stddev_exec_time | double precision | YES |  |
| rows | bigint | YES |  |
| shared_blks_hit | bigint | YES |  |
| shared_blks_read | bigint | YES |  |
| shared_blks_dirtied | bigint | YES |  |
| shared_blks_written | bigint | YES |  |
| local_blks_hit | bigint | YES |  |
| local_blks_read | bigint | YES |  |
| local_blks_dirtied | bigint | YES |  |
| local_blks_written | bigint | YES |  |
| temp_blks_read | bigint | YES |  |
| temp_blks_written | bigint | YES |  |
| blk_read_time | double precision | YES |  |
| blk_write_time | double precision | YES |  |
| temp_blk_read_time | double precision | YES |  |
| temp_blk_write_time | double precision | YES |  |
| wal_records | bigint | YES |  |
| wal_fpi | bigint | YES |  |
| wal_bytes | numeric | YES |  |
| jit_functions | bigint | YES |  |
| jit_generation_time | double precision | YES |  |
| jit_inlining_count | bigint | YES |  |
| jit_inlining_time | double precision | YES |  |
| jit_optimization_count | bigint | YES |  |
| jit_optimization_time | double precision | YES |  |
| jit_emission_count | bigint | YES |  |
| jit_emission_time | double precision | YES |  |

## extensions.pg_stat_statements_info

### Columns
| name | type | nullable | default |
|------|------|----------|---------|
| dealloc | bigint | YES |  |
| stats_reset | timestamp with time zone | YES |  |

## extensions.wrappers_fdw_stats

### Columns
| name | type | nullable | default |
|------|------|----------|---------|
| fdw_name | text | NO |  |
| create_times | bigint | YES |  |
| rows_in | bigint | YES |  |
| rows_out | bigint | YES |  |
| bytes_in | bigint | YES |  |
| bytes_out | bigint | YES |  |
| metadata | jsonb | YES |  |
| created_at | timestamp with time zone | NO | timezone('utc'::text, now()) |
| updated_at | timestamp with time zone | NO | timezone('utc'::text, now()) |

### Indexes
- wrappers_fdw_stats_pkey: CREATE UNIQUE INDEX wrappers_fdw_stats_pkey ON extensions.wrappers_fdw_stats USING btree (fdw_name)

## net._http_response

### Columns
| name | type | nullable | default |
|------|------|----------|---------|
| id | bigint | YES |  |
| status_code | integer | YES |  |
| content_type | text | YES |  |
| headers | jsonb | YES |  |
| content | text | YES |  |
| timed_out | boolean | YES |  |
| error_msg | text | YES |  |
| created | timestamp with time zone | NO | now() |

### Indexes
- _http_response_created_idx: CREATE INDEX _http_response_created_idx ON net._http_response USING btree (created)

## net.http_request_queue

### Columns
| name | type | nullable | default |
|------|------|----------|---------|
| id | bigint | NO | nextval('net.http_request_queue_id_seq'::regclass) |
| method | text | NO |  |
| url | text | NO |  |
| headers | jsonb | NO |  |
| body | bytea | YES |  |
| timeout_milliseconds | integer | NO |  |

## pgsodium.decrypted_key

### Columns
| name | type | nullable | default |
|------|------|----------|---------|
| id | uuid | YES |  |
| status | USER-DEFINED | YES |  |
| created | timestamp with time zone | YES |  |
| expires | timestamp with time zone | YES |  |
| key_type | USER-DEFINED | YES |  |
| key_id | bigint | YES |  |
| key_context | bytea | YES |  |
| name | text | YES |  |
| associated_data | text | YES |  |
| raw_key | bytea | YES |  |
| decrypted_raw_key | bytea | YES |  |
| raw_key_nonce | bytea | YES |  |
| parent_key | uuid | YES |  |
| comment | text | YES |  |

## pgsodium.key

### Columns
| name | type | nullable | default |
|------|------|----------|---------|
| id | uuid | NO | gen_random_uuid() |
| status | USER-DEFINED | YES | 'valid'::pgsodium.key_status |
| created | timestamp with time zone | NO | CURRENT_TIMESTAMP |
| expires | timestamp with time zone | YES |  |
| key_type | USER-DEFINED | YES |  |
| key_id | bigint | YES | nextval('pgsodium.key_key_id_seq'::regclass) |
| key_context | bytea | YES | '\x7067736f6469756d'::bytea |
| name | text | YES |  |
| associated_data | text | YES | 'associated'::text |
| raw_key | bytea | YES |  |
| raw_key_nonce | bytea | YES |  |
| parent_key | uuid | YES |  |
| comment | text | YES |  |
| user_data | text | YES |  |

### Indexes
- key_pkey: CREATE UNIQUE INDEX key_pkey ON pgsodium.key USING btree (id)
- key_status_idx: CREATE INDEX key_status_idx ON pgsodium.key USING btree (status) WHERE (status = ANY (ARRAY['valid'::pgsodium.key_status, 'default'::pgsodium.key_status]))
- key_status_idx1: CREATE UNIQUE INDEX key_status_idx1 ON pgsodium.key USING btree (status) WHERE (status = 'default'::pgsodium.key_status)
- key_key_id_key_context_key_type_idx: CREATE UNIQUE INDEX key_key_id_key_context_key_type_idx ON pgsodium.key USING btree (key_id, key_context, key_type)
- pgsodium_key_unique_name: CREATE UNIQUE INDEX pgsodium_key_unique_name ON pgsodium.key USING btree (name)

## pgsodium.mask_columns

### Columns
| name | type | nullable | default |
|------|------|----------|---------|
| attname | name | YES |  |
| attrelid | oid | YES |  |
| key_id | text | YES |  |
| key_id_column | text | YES |  |
| associated_columns | text | YES |  |
| nonce_column | text | YES |  |
| format_type | text | YES |  |

## pgsodium.masking_rule

### Columns
| name | type | nullable | default |
|------|------|----------|---------|
| attrelid | oid | YES |  |
| attnum | integer | YES |  |
| relnamespace | regnamespace | YES |  |
| relname | name | YES |  |
| attname | name | YES |  |
| format_type | text | YES |  |
| col_description | text | YES |  |
| key_id_column | text | YES |  |
| key_id | text | YES |  |
| associated_columns | text | YES |  |
| nonce_column | text | YES |  |
| view_name | text | YES |  |
| priority | integer | YES |  |
| security_invoker | boolean | YES |  |

## pgsodium.valid_key

### Columns
| name | type | nullable | default |
|------|------|----------|---------|
| id | uuid | YES |  |
| name | text | YES |  |
| status | USER-DEFINED | YES |  |
| key_type | USER-DEFINED | YES |  |
| key_id | bigint | YES |  |
| key_context | bytea | YES |  |
| created | timestamp with time zone | YES |  |
| expires | timestamp with time zone | YES |  |
| associated_data | text | YES |  |

## public.admin_users

### Columns
| name | type | nullable | default |
|------|------|----------|---------|
| id | uuid | NO | gen_random_uuid() |
| auth_id | uuid | YES |  |
| role | text | NO | 'admin'::text |
| permissions | jsonb | YES | '{}'::jsonb |
| created_at | timestamp with time zone | YES | now() |
| updated_at | timestamp with time zone | YES | now() |

### Indexes
- admin_users_pkey: CREATE UNIQUE INDEX admin_users_pkey ON public.admin_users USING btree (id)
- idx_admin_users_auth_id: CREATE INDEX idx_admin_users_auth_id ON public.admin_users USING btree (auth_id)

## public.app_settings

### Columns
| name | type | nullable | default |
|------|------|----------|---------|
| id | text | NO |  |
| settings | jsonb | NO |  |
| created_at | timestamp with time zone | NO | now() |
| updated_at | timestamp with time zone | NO | now() |

### Indexes
- app_settings_pkey: CREATE UNIQUE INDEX app_settings_pkey ON public.app_settings USING btree (id)

## public.bag_sizes

### Columns
| name | type | nullable | default |
|------|------|----------|---------|
| id | uuid | NO | gen_random_uuid() |
| name | text | NO |  |
| capacity | text | NO |  |
| price | numeric | NO |  |
| description | text | YES |  |
| is_popular | boolean | YES | false |
| sequence | integer | YES | 0 |
| created_at | timestamp with time zone | YES | now() |
| updated_at | timestamp with time zone | YES | now() |

### Indexes
- bag_sizes_pkey: CREATE UNIQUE INDEX bag_sizes_pkey ON public.bag_sizes USING btree (id)

## public.business_inquiries

### Columns
| name | type | nullable | default |
|------|------|----------|---------|
| id | uuid | NO | gen_random_uuid() |
| company_name | text | NO |  |
| business_type | text | NO |  |
| contact_name | text | NO |  |
| email | text | NO |  |
| phone | text | NO |  |
| additional_info | text | YES |  |
| requirements | jsonb | YES | '{}'::jsonb |
| status | text | NO | 'pending'::text |
| created_at | timestamp with time zone | YES | now() |
| updated_at | timestamp with time zone | YES | now() |

### Indexes
- business_inquiries_pkey: CREATE UNIQUE INDEX business_inquiries_pkey ON public.business_inquiries USING btree (id)

## public.categories

### Columns
| name | type | nullable | default |
|------|------|----------|---------|
| id | uuid | NO | gen_random_uuid() |
| name | text | NO |  |
| description | text | YES |  |
| icon | text | YES |  |
| sequence | integer | NO | 0 |
| status | boolean | YES | true |
| created_at | timestamp with time zone | YES | now() |
| updated_at | timestamp with time zone | YES | now() |
| service_id | uuid | NO |  |
| icon_name | text | YES |  |

### Foreign Keys
- service_id → public.services.id

### Indexes
- categories_pkey: CREATE UNIQUE INDEX categories_pkey ON public.categories USING btree (id)
- idx_categories_sequence: CREATE INDEX idx_categories_sequence ON public.categories USING btree (sequence)
- idx_categories_service_id: CREATE INDEX idx_categories_service_id ON public.categories USING btree (service_id)
- idx_categories_status: CREATE INDEX idx_categories_status ON public.categories USING btree (status)

## public.contact_messages

### Columns
| name | type | nullable | default |
|------|------|----------|---------|
| id | uuid | NO | gen_random_uuid() |
| first_name | text | NO |  |
| last_name | text | NO |  |
| email | text | NO |  |
| phone | text | YES |  |
| subject | text | NO |  |
| message | text | NO |  |
| created_at | timestamp with time zone | NO | now() |

### Indexes
- contact_messages_pkey: CREATE UNIQUE INDEX contact_messages_pkey ON public.contact_messages USING btree (id)

## public.custom_price_quotes

### Columns
| name | type | nullable | default |
|------|------|----------|---------|
| id | uuid | NO | gen_random_uuid() |
| user_id | uuid | YES |  |
| item_name | text | NO |  |
| description | text | NO |  |
| image_url | ARRAY | YES |  |
| suggested_price | numeric | YES |  |
| status | text | NO | 'pending'::text |
| urgency | text | NO | 'standard'::text |
| created_at | timestamp with time zone | YES | now() |
| facility_note | text | YES |  |
| admin_price | numeric | YES |  |
| admin_note | text | YES |  |
| admin_quoted_at | timestamp with time zone | YES |  |
| order_id | uuid | YES |  |
| order_type | text | NO | 'standard'::text |
| facility_id | uuid | YES |  |
| order_number | text | YES |  |
| facility_suggestion_price | numeric | YES |  |
| suggested_time | integer | NO | 1 |
| customer_name | text | YES |  |
| customer_email | text | YES |  |

### Indexes
- custom_price_quotes_pkey: CREATE UNIQUE INDEX custom_price_quotes_pkey ON public.custom_price_quotes USING btree (id)
- custom_price_quotes_created_at_idx: CREATE INDEX custom_price_quotes_created_at_idx ON public.custom_price_quotes USING btree (created_at DESC)
- custom_price_quotes_status_idx: CREATE INDEX custom_price_quotes_status_idx ON public.custom_price_quotes USING btree (status)
- custom_price_quotes_user_id_idx: CREATE INDEX custom_price_quotes_user_id_idx ON public.custom_price_quotes USING btree (user_id)
- idx_custom_price_quotes_created_at: CREATE INDEX idx_custom_price_quotes_created_at ON public.custom_price_quotes USING btree (created_at DESC)
- idx_custom_price_quotes_customer_email: CREATE INDEX idx_custom_price_quotes_customer_email ON public.custom_price_quotes USING btree (customer_email)
- idx_custom_price_quotes_facility_id: CREATE INDEX idx_custom_price_quotes_facility_id ON public.custom_price_quotes USING btree (facility_id)
- idx_custom_price_quotes_order_id: CREATE INDEX idx_custom_price_quotes_order_id ON public.custom_price_quotes USING btree (order_id)
- idx_custom_price_quotes_order_type: CREATE INDEX idx_custom_price_quotes_order_type ON public.custom_price_quotes USING btree (order_type)
- idx_custom_price_quotes_status: CREATE INDEX idx_custom_price_quotes_status ON public.custom_price_quotes USING btree (status)
- idx_custom_price_quotes_user_id: CREATE INDEX idx_custom_price_quotes_user_id ON public.custom_price_quotes USING btree (user_id)

## public.custom_price_quotes_view

### Columns
| name | type | nullable | default |
|------|------|----------|---------|
| id | uuid | YES |  |
| user_id | uuid | YES |  |
| item_name | text | YES |  |
| description | text | YES |  |
| image_url | ARRAY | YES |  |
| suggested_price | numeric | YES |  |
| status | text | YES |  |
| urgency | text | YES |  |
| created_at | timestamp with time zone | YES |  |
| facility_note | text | YES |  |
| admin_price | numeric | YES |  |
| admin_note | text | YES |  |
| admin_quoted_at | timestamp with time zone | YES |  |
| order_id | uuid | YES |  |
| order_type | text | YES |  |
| facility_id | uuid | YES |  |
| order_number | text | YES |  |
| facility_suggestion_price | numeric | YES |  |
| suggested_time | integer | YES |  |
| customer_email | character varying | YES |  |

## public.custom_price_quotes_with_user_info

### Columns
| name | type | nullable | default |
|------|------|----------|---------|
| id | uuid | YES |  |
| user_id | uuid | YES |  |
| item_name | text | YES |  |
| description | text | YES |  |
| image_url | ARRAY | YES |  |
| suggested_price | numeric | YES |  |
| status | text | YES |  |
| urgency | text | YES |  |
| created_at | timestamp with time zone | YES |  |
| facility_note | text | YES |  |
| admin_price | numeric | YES |  |
| admin_note | text | YES |  |
| admin_quoted_at | timestamp with time zone | YES |  |
| order_id | uuid | YES |  |
| order_type | text | YES |  |
| facility_id | uuid | YES |  |
| order_number | text | YES |  |
| facility_suggestion_price | numeric | YES |  |
| suggested_time | integer | YES |  |
| customer_email | character varying | YES |  |
| customer_name | text | YES |  |

## public.customers

### Columns
| name | type | nullable | default |
|------|------|----------|---------|
| id | uuid | NO | gen_random_uuid() |
| name | text | NO |  |
| email | text | YES |  |
| phone | text | YES |  |
| created_at | timestamp with time zone | YES | now() |
| updated_at | timestamp with time zone | YES | now() |

### Indexes
- customers_email_key: CREATE UNIQUE INDEX customers_email_key ON public.customers USING btree (email)
- customers_pkey: CREATE UNIQUE INDEX customers_pkey ON public.customers USING btree (id)
- customers_email_idx: CREATE INDEX customers_email_idx ON public.customers USING btree (email)

## public.debug_logs

### Columns
| name | type | nullable | default |
|------|------|----------|---------|
| id | uuid | NO | gen_random_uuid() |
| context | text | YES |  |
| data | jsonb | YES |  |
| created_at | timestamp without time zone | YES | now() |

### Indexes
- debug_logs_pkey: CREATE UNIQUE INDEX debug_logs_pkey ON public.debug_logs USING btree (id)
- idx_debug_logs_context: CREATE INDEX idx_debug_logs_context ON public.debug_logs USING btree (context)
- idx_debug_logs_created_at: CREATE INDEX idx_debug_logs_created_at ON public.debug_logs USING btree (created_at DESC)

## public.deliveries

### Columns
| name | type | nullable | default |
|------|------|----------|---------|
| id | uuid | NO | gen_random_uuid() |
| driver_id | uuid | YES |  |
| order_id | uuid | YES |  |
| status | text | NO | 'assigned'::text |
| pickup_time | timestamp with time zone | NO |  |
| dropoff_time | timestamp with time zone | NO |  |
| customer_name | text | NO |  |
| customer_phone | text | NO |  |
| pickup_address | jsonb | NO |  |
| dropoff_address | jsonb | NO |  |
| items | jsonb | NO |  |
| created_at | timestamp with time zone | YES | now() |
| updated_at | timestamp with time zone | YES | now() |

### Foreign Keys
- driver_id → public.drivers.id

### Indexes
- deliveries_pkey: CREATE UNIQUE INDEX deliveries_pkey ON public.deliveries USING btree (id)
- idx_deliveries_created_at: CREATE INDEX idx_deliveries_created_at ON public.deliveries USING btree (created_at)
- idx_deliveries_driver_id: CREATE INDEX idx_deliveries_driver_id ON public.deliveries USING btree (driver_id)
- idx_deliveries_order_id: CREATE INDEX idx_deliveries_order_id ON public.deliveries USING btree (order_id)
- idx_deliveries_status: CREATE INDEX idx_deliveries_status ON public.deliveries USING btree (status)

## public.discrepancy_items

### Columns
| name | type | nullable | default |
|------|------|----------|---------|
| id | uuid | NO | gen_random_uuid() |
| original_order_item_id | uuid | YES |  |
| product_name | text | NO |  |
| expected_quantity | integer | YES |  |
| actual_quantity | integer | NO |  |
| unit_price | numeric | YES |  |
| service_type | text | YES |  |
| notes | text | YES |  |
| photo_url | text | YES |  |
| status | text | NO | 'reported_by_facility'::text |
| created_at | timestamp with time zone | YES | now() |
| updated_at | timestamp with time zone | YES | now() |
| is_temporary | boolean | NO | false |
| category_name | text | YES |  |
| service_name | text | YES |  |
| product_id | uuid | YES |  |
| service_id | uuid | YES |  |
| category_id | uuid | YES |  |
| order_id | uuid | YES |  |

### Foreign Keys
- category_id → public.categories.id
- order_id → public.original_orders.id
- original_order_item_id → public.original_order_items.id
- product_id → public.items.id
- service_id → public.services.id

### Indexes
- discrepancy_items_pkey: CREATE UNIQUE INDEX discrepancy_items_pkey ON public.discrepancy_items USING btree (id)
- idx_discrepancy_items_category_id: CREATE INDEX idx_discrepancy_items_category_id ON public.discrepancy_items USING btree (category_id)
- idx_discrepancy_items_category_name: CREATE INDEX idx_discrepancy_items_category_name ON public.discrepancy_items USING btree (category_name)
- idx_discrepancy_items_created_at: CREATE INDEX idx_discrepancy_items_created_at ON public.discrepancy_items USING btree (created_at DESC)
- idx_discrepancy_items_order_id: CREATE INDEX idx_discrepancy_items_order_id ON public.discrepancy_items USING btree (original_order_item_id)
- idx_discrepancy_items_original_order_item_id: CREATE INDEX idx_discrepancy_items_original_order_item_id ON public.discrepancy_items USING btree (original_order_item_id)
- idx_discrepancy_items_product_id: CREATE INDEX idx_discrepancy_items_product_id ON public.discrepancy_items USING btree (product_id)
- idx_discrepancy_items_refs: CREATE INDEX idx_discrepancy_items_refs ON public.discrepancy_items USING btree (product_id, service_id, category_id)
- idx_discrepancy_items_service_id: CREATE INDEX idx_discrepancy_items_service_id ON public.discrepancy_items USING btree (service_id)
- idx_discrepancy_items_service_name: CREATE INDEX idx_discrepancy_items_service_name ON public.discrepancy_items USING btree (service_name)
- idx_discrepancy_items_status: CREATE INDEX idx_discrepancy_items_status ON public.discrepancy_items USING btree (status)
- idx_discrepancy_items_temporary: CREATE INDEX idx_discrepancy_items_temporary ON public.discrepancy_items USING btree (is_temporary) WHERE (is_temporary = true)

## public.driver_app_locations

### Columns
| name | type | nullable | default |
|------|------|----------|---------|
| id | uuid | NO | gen_random_uuid() |
| driver_id | uuid | YES |  |
| location | USER-DEFINED | NO |  |
| timestamp | timestamp with time zone | YES | now() |
| speed | numeric | YES | 0 |
| heading | numeric | YES | 0 |
| created_at | timestamp with time zone | YES | now() |

### Foreign Keys
- driver_id → public.drivers.id

### Indexes
- driver_app_locations_pkey: CREATE UNIQUE INDEX driver_app_locations_pkey ON public.driver_app_locations USING btree (id)
- idx_driver_app_locations_driver_timestamp: CREATE INDEX idx_driver_app_locations_driver_timestamp ON public.driver_app_locations USING btree (driver_id, "timestamp")
- idx_driver_app_locations_location: CREATE INDEX idx_driver_app_locations_location ON public.driver_app_locations USING gist (location)

## public.driver_app_orders

### Columns
| name | type | nullable | default |
|------|------|----------|---------|
| id | uuid | NO | gen_random_uuid() |
| driver_id | uuid | YES |  |
| customer_name | text | NO | ''::text |
| customer_phone | text | YES | ''::text |
| pickup_address | text | NO | ''::text |
| dropoff_address | text | NO | ''::text |
| pickup_location | USER-DEFINED | YES |  |
| dropoff_location | USER-DEFINED | YES |  |
| order_type | text | NO | 'pickup_customer'::text |
| status | text | YES | 'pending'::text |
| qr_code | text | YES | ''::text |
| notes | text | YES | ''::text |
| estimated_duration | integer | YES | 0 |
| actual_duration | integer | YES | 0 |
| proof_photo_url | text | YES | ''::text |
| signature_url | text | YES | ''::text |
| scheduled_date | date | YES | CURRENT_DATE |
| completed_at | timestamp with time zone | YES |  |
| created_at | timestamp with time zone | YES | now() |
| updated_at | timestamp with time zone | YES | now() |

### Foreign Keys
- driver_id → public.drivers.id

### Indexes
- idx_driver_app_orders_pickup_location: CREATE INDEX idx_driver_app_orders_pickup_location ON public.driver_app_orders USING gist (pickup_location)
- idx_driver_app_orders_dropoff_location: CREATE INDEX idx_driver_app_orders_dropoff_location ON public.driver_app_orders USING gist (dropoff_location)
- driver_app_orders_pkey: CREATE UNIQUE INDEX driver_app_orders_pkey ON public.driver_app_orders USING btree (id)
- idx_driver_app_orders_driver_date: CREATE INDEX idx_driver_app_orders_driver_date ON public.driver_app_orders USING btree (driver_id, scheduled_date)
- idx_driver_app_orders_status: CREATE INDEX idx_driver_app_orders_status ON public.driver_app_orders USING btree (status)
- idx_driver_app_orders_created_at: CREATE INDEX idx_driver_app_orders_created_at ON public.driver_app_orders USING btree (created_at DESC)

## public.driver_app_shifts

### Columns
| name | type | nullable | default |
|------|------|----------|---------|
| id | uuid | NO | gen_random_uuid() |
| driver_id | uuid | YES |  |
| start_time | timestamp with time zone | YES | now() |
| end_time | timestamp with time zone | YES |  |
| total_orders | integer | YES | 0 |
| total_distance | numeric | YES | 0 |
| status | text | YES | 'active'::text |
| created_at | timestamp with time zone | YES | now() |
| updated_at | timestamp with time zone | YES | now() |

### Foreign Keys
- driver_id → public.drivers.id

### Indexes
- driver_app_shifts_pkey: CREATE UNIQUE INDEX driver_app_shifts_pkey ON public.driver_app_shifts USING btree (id)
- idx_driver_app_shifts_driver: CREATE INDEX idx_driver_app_shifts_driver ON public.driver_app_shifts USING btree (driver_id)
- idx_driver_app_shifts_status: CREATE INDEX idx_driver_app_shifts_status ON public.driver_app_shifts USING btree (status)

## public.driver_credentials

### Columns
| name | type | nullable | default |
|------|------|----------|---------|
| id | uuid | NO | gen_random_uuid() |
| driver_id | uuid | YES |  |
| username | text | NO |  |
| password_hash | text | NO |  |
| created_at | timestamp with time zone | YES | now() |
| updated_at | timestamp with time zone | YES | now() |

### Indexes
- driver_credentials_pkey: CREATE UNIQUE INDEX driver_credentials_pkey ON public.driver_credentials USING btree (id)
- driver_credentials_username_key: CREATE UNIQUE INDEX driver_credentials_username_key ON public.driver_credentials USING btree (username)

## public.driver_packages

### Columns
| name | type | nullable | default |
|------|------|----------|---------|
| id | uuid | NO | gen_random_uuid() |
| shift_id | uuid | YES |  |
| driver_id | uuid | YES |  |
| facility_id | uuid | YES |  |
| package_date | date | NO |  |
| start_time | time without time zone | NO |  |
| end_time | time without time zone | NO |  |
| total_orders | integer | NO | 0 |
| status | text | NO | 'pending'::text |
| route_overview | jsonb | YES | '{}'::jsonb |
| created_at | timestamp with time zone | YES | now() |
| updated_at | timestamp with time zone | YES | now() |

### Foreign Keys
- shift_id → public.driver_shifts.id

### Indexes
- driver_packages_pkey: CREATE UNIQUE INDEX driver_packages_pkey ON public.driver_packages USING btree (id)
- idx_driver_packages_driver_id: CREATE INDEX idx_driver_packages_driver_id ON public.driver_packages USING btree (driver_id)
- idx_driver_packages_package_date: CREATE INDEX idx_driver_packages_package_date ON public.driver_packages USING btree (package_date)
- idx_driver_packages_status: CREATE INDEX idx_driver_packages_status ON public.driver_packages USING btree (status)
- idx_driver_packages_time_lookup: CREATE INDEX idx_driver_packages_time_lookup ON public.driver_packages USING btree (facility_id, package_date, start_time, end_time) WHERE (status = ANY (ARRAY['pending'::text, 'assigned'::text]))

## public.driver_ratings

### Columns
| name | type | nullable | default |
|------|------|----------|---------|
| id | uuid | NO | gen_random_uuid() |
| driver_id | uuid | YES |  |
| rating | numeric | NO |  |
| review | text | YES |  |
| customer_id | uuid | YES |  |
| created_at | timestamp with time zone | YES | now() |
| updated_at | timestamp with time zone | YES | now() |

### Foreign Keys
- customer_id → public.users.id

### Indexes
- driver_ratings_pkey: CREATE UNIQUE INDEX driver_ratings_pkey ON public.driver_ratings USING btree (id)

## public.driver_shifts

### Columns
| name | type | nullable | default |
|------|------|----------|---------|
| id | uuid | NO | gen_random_uuid() |
| driver_id | uuid | YES |  |
| start_time | timestamp with time zone | NO |  |
| end_time | timestamp with time zone | YES |  |
| status | character varying | YES | 'ongoing'::character varying |
| created_at | timestamp with time zone | YES | now() |
| updated_at | timestamp with time zone | YES | now() |

### Indexes
- driver_shifts_pkey: CREATE UNIQUE INDEX driver_shifts_pkey ON public.driver_shifts USING btree (id)

## public.drivers

### Columns
| name | type | nullable | default |
|------|------|----------|---------|
| id | uuid | NO | gen_random_uuid() |
| name | text | NO |  |
| email | text | NO |  |
| phone | text | NO |  |
| license_number | text | NO |  |
| status | integer | YES | 1 |
| facility_id | uuid | YES |  |
| user_id | uuid | YES |  |
| created_at | timestamp with time zone | YES | now() |
| updated_at | timestamp with time zone | YES | now() |
| vehicle_info | jsonb | YES | '{}'::jsonb |
| current_location | USER-DEFINED | YES |  |

### Foreign Keys
- facility_id → public.facilities.id

### Indexes
- drivers_email_key: CREATE UNIQUE INDEX drivers_email_key ON public.drivers USING btree (email)
- drivers_pkey: CREATE UNIQUE INDEX drivers_pkey ON public.drivers USING btree (id)
- idx_drivers_email: CREATE INDEX idx_drivers_email ON public.drivers USING btree (email)
- idx_drivers_facility_id: CREATE INDEX idx_drivers_facility_id ON public.drivers USING btree (facility_id)
- idx_drivers_status: CREATE INDEX idx_drivers_status ON public.drivers USING btree (status)
- idx_drivers_user_id: CREATE INDEX idx_drivers_user_id ON public.drivers USING btree (user_id)
- idx_drivers_current_location: CREATE INDEX idx_drivers_current_location ON public.drivers USING gist (current_location)

## public.email_queue

### Columns
| name | type | nullable | default |
|------|------|----------|---------|
| id | uuid | NO | gen_random_uuid() |
| recipient | text | NO |  |
| subject | text | NO |  |
| content | text | NO |  |
| status | text | NO | 'pending'::text |
| metadata | jsonb | YES |  |
| created_at | timestamp with time zone | YES | now() |
| processed_at | timestamp with time zone | YES |  |
| error_message | text | YES |  |

### Indexes
- email_queue_pkey: CREATE UNIQUE INDEX email_queue_pkey ON public.email_queue USING btree (id)
- idx_email_queue_status: CREATE INDEX idx_email_queue_status ON public.email_queue USING btree (status)

## public.email_templates

### Columns
| name | type | nullable | default |
|------|------|----------|---------|
| id | uuid | NO | gen_random_uuid() |
| name | text | NO |  |
| subject | text | NO |  |
| body_html | text | NO |  |
| created_at | timestamp with time zone | YES | now() |

### Indexes
- email_templates_name_key: CREATE UNIQUE INDEX email_templates_name_key ON public.email_templates USING btree (name)
- email_templates_pkey: CREATE UNIQUE INDEX email_templates_pkey ON public.email_templates USING btree (id)

## public.facilities

### Columns
| name | type | nullable | default |
|------|------|----------|---------|
| id | uuid | NO | gen_random_uuid() |
| name | text | NO |  |
| email | text | NO |  |
| phone | text | NO |  |
| address | text | NO |  |
| latitude | numeric | NO |  |
| longitude | numeric | NO |  |
| radius | numeric | NO | 5 |
| status | integer | YES | 1 |
| user_id | uuid | YES |  |
| created_at | timestamp with time zone | YES | now() |
| updated_at | timestamp with time zone | YES | now() |

### Indexes
- facilities_email_key: CREATE UNIQUE INDEX facilities_email_key ON public.facilities USING btree (email)
- facilities_pkey: CREATE UNIQUE INDEX facilities_pkey ON public.facilities USING btree (id)
- idx_facilities_email: CREATE INDEX idx_facilities_email ON public.facilities USING btree (email)
- idx_facilities_status: CREATE INDEX idx_facilities_status ON public.facilities USING btree (status)
- idx_facilities_user_id: CREATE INDEX idx_facilities_user_id ON public.facilities USING btree (user_id)

## public.facility_drivers

### Columns
| name | type | nullable | default |
|------|------|----------|---------|
| id | uuid | NO | gen_random_uuid() |
| facility_id | uuid | YES |  |
| driver_id | uuid | YES |  |
| created_at | timestamp with time zone | YES | now() |
| updated_at | timestamp with time zone | YES | now() |

### Indexes
- facility_drivers_pkey: CREATE UNIQUE INDEX facility_drivers_pkey ON public.facility_drivers USING btree (id)
- unique_facility_driver_assignment: CREATE UNIQUE INDEX unique_facility_driver_assignment ON public.facility_drivers USING btree (facility_id, driver_id)
- idx_facility_drivers_driver_id: CREATE INDEX idx_facility_drivers_driver_id ON public.facility_drivers USING btree (driver_id)
- idx_facility_drivers_facility_id: CREATE INDEX idx_facility_drivers_facility_id ON public.facility_drivers USING btree (facility_id)

## public.faq_categories

### Columns
| name | type | nullable | default |
|------|------|----------|---------|
| id | uuid | NO | gen_random_uuid() |
| name | text | NO |  |
| icon_name | text | NO |  |
| sequence | integer | YES | 0 |
| created_at | timestamp with time zone | YES | now() |
| updated_at | timestamp with time zone | YES | now() |
| color_hex | text | YES |  |

### Indexes
- faq_categories_pkey: CREATE UNIQUE INDEX faq_categories_pkey ON public.faq_categories USING btree (id)

## public.faqs

### Columns
| name | type | nullable | default |
|------|------|----------|---------|
| id | uuid | NO | gen_random_uuid() |
| category_id | uuid | NO |  |
| question | text | NO |  |
| answer | text | NO |  |
| is_popular | boolean | YES | false |
| sequence | integer | YES | 0 |
| created_at | timestamp with time zone | YES | now() |
| updated_at | timestamp with time zone | YES | now() |

### Foreign Keys
- category_id → public.faq_categories.id

### Indexes
- faqs_pkey: CREATE UNIQUE INDEX faqs_pkey ON public.faqs USING btree (id)

## public.geography_columns

### Columns
| name | type | nullable | default |
|------|------|----------|---------|
| f_table_catalog | name | YES |  |
| f_table_schema | name | YES |  |
| f_table_name | name | YES |  |
| f_geography_column | name | YES |  |
| coord_dimension | integer | YES |  |
| srid | integer | YES |  |
| type | text | YES |  |

## public.geometry_columns

### Columns
| name | type | nullable | default |
|------|------|----------|---------|
| f_table_catalog | character varying | YES |  |
| f_table_schema | name | YES |  |
| f_table_name | name | YES |  |
| f_geometry_column | name | YES |  |
| coord_dimension | integer | YES |  |
| srid | integer | YES |  |
| type | character varying | YES |  |

## public.how_it_works_steps

### Columns
| name | type | nullable | default |
|------|------|----------|---------|
| id | uuid | NO | gen_random_uuid() |
| number | text | NO |  |
| title | text | NO |  |
| description | text | NO |  |
| icon_name | text | NO |  |
| color | text | NO |  |
| sequence | integer | NO |  |
| created_at | timestamp with time zone | YES | now() |
| updated_at | timestamp with time zone | YES | now() |
| color_hex | text | YES |  |
| icon_url | text | YES |  |

### Indexes
- how_it_works_steps_pkey: CREATE UNIQUE INDEX how_it_works_steps_pkey ON public.how_it_works_steps USING btree (id)

## public.inactive_facilities

### Columns
| name | type | nullable | default |
|------|------|----------|---------|
| id | uuid | NO | gen_random_uuid() |
| facility_id | uuid | YES |  |
| deactivated_at | timestamp with time zone | YES | now() |
| reason | text | YES |  |
| affected_orders | jsonb | YES |  |
| affected_deliveries | jsonb | YES |  |
| metadata | jsonb | YES |  |

### Foreign Keys
- facility_id → public.facilities.id

### Indexes
- inactive_facilities_pkey: CREATE UNIQUE INDEX inactive_facilities_pkey ON public.inactive_facilities USING btree (id)
- idx_inactive_facilities_deactivated_at: CREATE INDEX idx_inactive_facilities_deactivated_at ON public.inactive_facilities USING btree (deactivated_at)
- idx_inactive_facilities_facility_id: CREATE INDEX idx_inactive_facilities_facility_id ON public.inactive_facilities USING btree (facility_id)

## public.issues

### Columns
| name | type | nullable | default |
|------|------|----------|---------|
| id | uuid | NO | gen_random_uuid() |
| order_id | uuid | YES |  |
| reported_by | uuid | YES |  |
| type | text | NO |  |
| description | text | YES |  |
| status | text | YES | 'open'::text |
| created_at | timestamp with time zone | YES | now() |
| updated_at | timestamp with time zone | YES | now() |

### Indexes
- issues_pkey: CREATE UNIQUE INDEX issues_pkey ON public.issues USING btree (id)
- idx_issues_order: CREATE INDEX idx_issues_order ON public.issues USING btree (order_id)

## public.items

### Columns
| name | type | nullable | default |
|------|------|----------|---------|
| id | uuid | NO | gen_random_uuid() |
| category_id | uuid | YES |  |
| name | text | NO |  |
| description | text | YES |  |
| price | numeric | YES |  |
| is_custom_price | boolean | YES | false |
| is_popular | boolean | YES | false |
| sequence | integer | NO | 0 |
| status | boolean | YES | true |
| created_at | timestamp with time zone | YES | now() |
| updated_at | timestamp with time zone | YES | now() |
| custom_pricing | boolean | YES | false |
| unit_label | text | YES |  |
| unit_price | numeric | YES |  |
| min_input_value | numeric | YES |  |
| max_input_value | numeric | YES |  |
| input_placeholder | text | YES |  |
| service_id | uuid | YES |  |
| facility_added | boolean | NO | false |
| icon | text | YES |  |
| icon_name | text | YES |  |

### Foreign Keys
- category_id → public.categories.id
- service_id → public.services.id

### Indexes
- items_pkey: CREATE UNIQUE INDEX items_pkey ON public.items USING btree (id)
- idx_items_category_id: CREATE INDEX idx_items_category_id ON public.items USING btree (category_id)
- idx_items_facility_added: CREATE INDEX idx_items_facility_added ON public.items USING btree (facility_added) WHERE (facility_added = true)
- idx_items_popular: CREATE INDEX idx_items_popular ON public.items USING btree (is_popular) WHERE (is_popular = true)
- idx_items_sequence: CREATE INDEX idx_items_sequence ON public.items USING btree (sequence)
- idx_items_service_id: CREATE INDEX idx_items_service_id ON public.items USING btree (service_id)
- idx_items_status: CREATE INDEX idx_items_status ON public.items USING btree (status)

## public.media

### Columns
| name | type | nullable | default |
|------|------|----------|---------|
| id | uuid | NO | gen_random_uuid() |
| name | text | NO |  |
| url | text | NO |  |
| type | text | NO |  |
| size | integer | NO |  |
| created_at | timestamp with time zone | YES | now() |
| updated_at | timestamp with time zone | YES | now() |

### Indexes
- media_pkey: CREATE UNIQUE INDEX media_pkey ON public.media USING btree (id)

## public.order_issues

### Columns
| name | type | nullable | default |
|------|------|----------|---------|
| id | uuid | NO | gen_random_uuid() |
| order_id | uuid | YES |  |
| issue_type | text | NO |  |
| description | text | NO |  |
| reported_by | uuid | YES |  |
| resolved_at | timestamp with time zone | YES |  |
| resolution_notes | text | YES |  |
| created_at | timestamp with time zone | YES | now() |

### Indexes
- order_issues_pkey: CREATE UNIQUE INDEX order_issues_pkey ON public.order_issues USING btree (id)
- idx_order_issues_created_at: CREATE INDEX idx_order_issues_created_at ON public.order_issues USING btree (created_at DESC)
- idx_order_issues_order_id: CREATE INDEX idx_order_issues_order_id ON public.order_issues USING btree (order_id)

## public.order_items

### Columns
| name | type | nullable | default |
|------|------|----------|---------|
| id | uuid | NO | gen_random_uuid() |
| order_id | uuid | YES |  |
| product_id | uuid | YES |  |
| product_name | text | NO |  |
| quantity | integer | NO |  |
| unit_price | numeric | NO |  |
| subtotal | numeric | NO |  |
| created_at | timestamp with time zone | YES | now() |
| updated_at | timestamp with time zone | YES | now() |
| calculated_price | numeric | YES |  |
| custom_input_value | numeric | YES |  |
| unit_label | text | YES |  |
| description | text | YES |  |
| photo_url | text | YES |  |
| service_type | text | YES |  |
| actual_quantity | integer | YES |  |
| service_id | uuid | YES |  |
| category_id | uuid | YES |  |
| category_name | text | YES |  |
| service_name | text | YES |  |
| is_temporary | boolean | NO | false |
| is_facility_added | boolean | NO | false |

### Foreign Keys
- order_id → public.orders.id

### Indexes
- order_items_pkey: CREATE UNIQUE INDEX order_items_pkey ON public.order_items USING btree (id)
- idx_order_items_order_id: CREATE INDEX idx_order_items_order_id ON public.order_items USING btree (order_id)
- idx_order_items_service_id: CREATE INDEX idx_order_items_service_id ON public.order_items USING btree (service_id)
- idx_order_items_category_id: CREATE INDEX idx_order_items_category_id ON public.order_items USING btree (category_id)

## public.order_notifications

### Columns
| name | type | nullable | default |
|------|------|----------|---------|
| id | uuid | NO | gen_random_uuid() |
| order_id | uuid | YES |  |
| user_id | uuid | YES |  |
| type | text | NO |  |
| title | text | NO |  |
| message | text | NO |  |
| metadata | jsonb | YES |  |
| read | boolean | YES | false |
| created_at | timestamp with time zone | YES | now() |

### Indexes
- order_notifications_pkey: CREATE UNIQUE INDEX order_notifications_pkey ON public.order_notifications USING btree (id)
- idx_order_notifications_order_id: CREATE INDEX idx_order_notifications_order_id ON public.order_notifications USING btree (order_id)
- idx_order_notifications_user_id: CREATE INDEX idx_order_notifications_user_id ON public.order_notifications USING btree (user_id)

## public.order_reviews

### Columns
| name | type | nullable | default |
|------|------|----------|---------|
| id | uuid | NO | gen_random_uuid() |
| order_id | uuid | NO |  |
| user_id | uuid | NO |  |
| rating | integer | NO |  |
| comment | text | YES |  |
| created_at | timestamp with time zone | YES | now() |

### Indexes
- order_reviews_pkey: CREATE UNIQUE INDEX order_reviews_pkey ON public.order_reviews USING btree (id)
- idx_order_reviews_order_id: CREATE INDEX idx_order_reviews_order_id ON public.order_reviews USING btree (order_id)
- idx_order_reviews_rating: CREATE INDEX idx_order_reviews_rating ON public.order_reviews USING btree (rating)
- idx_order_reviews_user_id: CREATE INDEX idx_order_reviews_user_id ON public.order_reviews USING btree (user_id)

## public.order_status_definitions

### Columns
| name | type | nullable | default |
|------|------|----------|---------|
| id | text | NO |  |
| name | text | NO |  |
| description | text | NO |  |
| icon_name | text | NO |  |
| color_class | text | NO |  |
| sequence | integer | NO |  |
| created_at | timestamp with time zone | YES | now() |
| updated_at | timestamp with time zone | YES | now() |

### Indexes
- order_status_definitions_pkey: CREATE UNIQUE INDEX order_status_definitions_pkey ON public.order_status_definitions USING btree (id)

## public.order_status_history

### Columns
| name | type | nullable | default |
|------|------|----------|---------|
| id | uuid | NO | gen_random_uuid() |
| order_id | uuid | YES |  |
| previous_status | text | YES |  |
| new_status | text | NO |  |
| changed_by | uuid | YES |  |
| changed_at | timestamp with time zone | YES | now() |
| notes | text | YES |  |

### Indexes
- order_status_history_pkey: CREATE UNIQUE INDEX order_status_history_pkey ON public.order_status_history USING btree (id)
- idx_order_status_history_changed_at: CREATE INDEX idx_order_status_history_changed_at ON public.order_status_history USING btree (changed_at DESC)
- idx_order_status_history_order_id: CREATE INDEX idx_order_status_history_order_id ON public.order_status_history USING btree (order_id)

## public.order_status_logs

### Columns
| name | type | nullable | default |
|------|------|----------|---------|
| id | uuid | NO | gen_random_uuid() |
| order_id | uuid | YES |  |
| status | text | NO |  |
| notes | text | YES |  |
| logged_by | uuid | YES |  |
| created_at | timestamp with time zone | YES | now() |
| photos | ARRAY | YES | '{}'::text[] |
| orders_id | uuid | YES |  |

### Foreign Keys
- order_id → public.orders.id
- orders_id → public.orders.id

### Indexes
- order_status_logs_pkey: CREATE UNIQUE INDEX order_status_logs_pkey ON public.order_status_logs USING btree (id)
- idx_order_status_logs_order_id: CREATE INDEX idx_order_status_logs_order_id ON public.order_status_logs USING btree (order_id)
- idx_order_status_logs_created_at: CREATE INDEX idx_order_status_logs_created_at ON public.order_status_logs USING btree (created_at DESC)

## public.order_statuses

### Columns
| name | type | nullable | default |
|------|------|----------|---------|
| id | uuid | NO | gen_random_uuid() |
| user_id | uuid | YES |  |
| order_id | uuid | YES |  |
| title | character varying | NO |  |
| status_id | integer | NO |  |
| message | text | YES |  |
| platform | character varying | NO |  |
| created_at | timestamp with time zone | YES | now() |
| updated_at | timestamp with time zone | YES | now() |

### Foreign Keys
- user_id → public.users.id

### Indexes
- order_statuses_pkey: CREATE UNIQUE INDEX order_statuses_pkey ON public.order_statuses USING btree (id)

## public.orders

### Columns
| name | type | nullable | default |
|------|------|----------|---------|
| id | uuid | NO | gen_random_uuid() |
| user_id | uuid | NO |  |
| order_number | character varying | NO |  |
| customer_name | text | NO |  |
| email | text | NO |  |
| phone | text | YES |  |
| shipping_address | text | NO |  |
| status | text | NO | 'pending'::text |
| payment_method | text | NO |  |
| payment_status | text | YES | 'pending'::text |
| transaction_id | text | YES |  |
| shipping_method | text | NO |  |
| special_instructions | text | YES |  |
| subtotal | numeric | NO |  |
| tax | numeric | NO | 0 |
| shipping_fee | numeric | NO | 0 |
| total_amount | numeric | NO |  |
| created_at | timestamp with time zone | YES | now() |
| updated_at | timestamp with time zone | YES | now() |
| pickup_date | timestamp with time zone | NO |  |
| delivery_date | timestamp with time zone | YES |  |
| type | text | YES | 'delivery'::text |
| service_id | uuid | YES |  |
| service_name | text | YES |  |
| category_id | uuid | YES |  |
| category_name | text | YES |  |
| last_status_update | timestamp with time zone | YES | now() |
| metadata | jsonb | YES | '{}'::jsonb |
| customer_id | uuid | YES |  |
| facility_id | uuid | YES |  |
| estimated_pickup_time | text | YES |  |
| estimated_dropoff_time | text | YES |  |

### Foreign Keys
- category_id → public.categories.id
- customer_id → public.customers.id
- facility_id → public.facilities.id
- service_id → public.services.id

### Indexes
- orders_pkey: CREATE UNIQUE INDEX orders_pkey ON public.orders USING btree (id)
- orders_order_number_key: CREATE UNIQUE INDEX orders_order_number_key ON public.orders USING btree (order_number)
- idx_orders_user_id: CREATE INDEX idx_orders_user_id ON public.orders USING btree (user_id)
- idx_orders_order_number: CREATE INDEX idx_orders_order_number ON public.orders USING btree (order_number)
- idx_orders_created_at: CREATE INDEX idx_orders_created_at ON public.orders USING btree (created_at DESC)
- idx_orders_status: CREATE INDEX idx_orders_status ON public.orders USING btree (status)
- idx_orders_customer_id: CREATE INDEX idx_orders_customer_id ON public.orders USING btree (customer_id)
- idx_orders_service_id: CREATE INDEX idx_orders_service_id ON public.orders USING btree (service_id)
- idx_orders_category_id: CREATE INDEX idx_orders_category_id ON public.orders USING btree (category_id)
- idx_orders_facility_id: CREATE INDEX idx_orders_facility_id ON public.orders USING btree (facility_id)

## public.original_order_items

### Columns
| name | type | nullable | default |
|------|------|----------|---------|
| id | uuid | NO | gen_random_uuid() |
| order_id | uuid | YES |  |
| product_id | uuid | NO |  |
| product_name | text | NO |  |
| quantity | integer | NO |  |
| unit_price | numeric | NO |  |
| subtotal | numeric | NO |  |
| created_at | timestamp with time zone | YES | now() |
| updated_at | timestamp with time zone | YES | now() |
| calculated_price | numeric | YES |  |
| custom_input_value | numeric | YES |  |
| unit_label | text | YES |  |
| description | text | YES |  |
| photo_url | text | YES |  |
| service_type | text | YES |  |
| actual_quantity | integer | YES |  |
| service_id | uuid | YES |  |
| category_id | uuid | YES |  |
| category_name | text | YES |  |
| service_name | text | YES |  |
| is_temporary | boolean | NO | false |

### Foreign Keys
- category_id → public.categories.id
- order_id → public.original_orders.id
- service_id → public.services.id

### Indexes
- original_order_items_pkey: CREATE UNIQUE INDEX original_order_items_pkey ON public.original_order_items USING btree (id)
- idx_original_order_items_category_id: CREATE INDEX idx_original_order_items_category_id ON public.original_order_items USING btree (category_id)
- idx_original_order_items_order_id: CREATE INDEX idx_original_order_items_order_id ON public.original_order_items USING btree (order_id)
- idx_original_order_items_product_id: CREATE INDEX idx_original_order_items_product_id ON public.original_order_items USING btree (product_id)
- idx_original_order_items_service_id: CREATE INDEX idx_original_order_items_service_id ON public.original_order_items USING btree (service_id)

## public.original_orders

### Columns
| name | type | nullable | default |
|------|------|----------|---------|
| id | uuid | NO | gen_random_uuid() |
| order_number | character varying | NO |  |
| user_id | uuid | YES |  |
| customer_name | text | NO |  |
| email | text | NO |  |
| phone | text | YES |  |
| shipping_address | text | NO |  |
| status | text | NO | 'pending'::text |
| payment_method | text | YES |  |
| payment_status | text | YES | 'pending'::text |
| transaction_id | text | YES |  |
| shipping_method | text | NO |  |
| special_instructions | text | YES |  |
| subtotal | numeric | NO |  |
| tax | numeric | NO | 0 |
| shipping_fee | numeric | NO | 0 |
| total_amount | numeric | NO |  |
| created_at | timestamp with time zone | YES | now() |
| updated_at | timestamp with time zone | YES | now() |
| qr_code | text | YES |  |
| assigned_driver_id | uuid | YES |  |
| last_status_update | timestamp with time zone | YES | now() |
| type | text | YES | 'delivery'::text |
| facility_id | uuid | YES |  |
| latitude | text | YES |  |
| longitude | text | YES |  |
| is_pickup_completed | boolean | YES | false |
| is_facility_processing | boolean | YES | false |
| is_dropoff_completed | boolean | YES | false |
| pickup_date | timestamp with time zone | NO |  |
| delivery_date | timestamp with time zone | YES |  |
| order_type | text | YES | 'standard'::text |
| quote_status | text | YES | 'none'::text |
| facility_updated_items | jsonb | YES |  |
| facility_notes | text | YES |  |
| item_discrepancy_photo_url | text | YES |  |
| customer_item_decision | text | YES |  |
| admin_comment | text | YES |  |
| assigned_pickup_driver_id | uuid | YES |  |
| assigned_dropoff_driver_id | uuid | YES |  |
| estimated_pickup_time | text | YES |  |
| estimated_dropoff_time | text | YES |  |
| discrepancy_status | text | YES |  |
| is_discrepancy_order | boolean | YES | false |
| original_order_id | uuid | YES |  |
| discrepancy_number | integer | YES |  |
| discrepancy_resolution_notes | text | YES |  |
| discrepancy_resolved_at | timestamp with time zone | YES |  |
| discrepancy_resolved_by | uuid | YES |  |
| service_id | uuid | YES |  |
| service_name | text | YES |  |
| category_id | uuid | YES |  |
| category_name | text | YES |  |
| internal_notes | text | YES |  |
| customer_id | uuid | YES |  |
| has_discrepancy | boolean | YES | false |
| delivery_by | timestamp with time zone | YES |  |
| metadata | jsonb | YES | '{}'::jsonb |

### Foreign Keys
- category_id → public.categories.id
- customer_id → public.customers.id
- service_id → public.services.id

### Indexes
- original_orders_order_number_key: CREATE UNIQUE INDEX original_orders_order_number_key ON public.original_orders USING btree (order_number)
- original_orders_pkey: CREATE UNIQUE INDEX original_orders_pkey ON public.original_orders USING btree (id)
- idx_original_orders_created_at: CREATE INDEX idx_original_orders_created_at ON public.original_orders USING btree (created_at DESC)
- idx_original_orders_order_number: CREATE INDEX idx_original_orders_order_number ON public.original_orders USING btree (order_number)
- idx_original_orders_user_id: CREATE INDEX idx_original_orders_user_id ON public.original_orders USING btree (user_id)

## public.package_logs

### Columns
| name | type | nullable | default |
|------|------|----------|---------|
| id | uuid | NO | gen_random_uuid() |
| package_id | uuid | YES |  |
| event_type | text | NO |  |
| details | jsonb | YES | '{}'::jsonb |
| created_at | timestamp with time zone | YES | now() |

### Foreign Keys
- package_id → public.driver_packages.id

### Indexes
- package_logs_pkey: CREATE UNIQUE INDEX package_logs_pkey ON public.package_logs USING btree (id)
- idx_package_logs_event: CREATE INDEX idx_package_logs_event ON public.package_logs USING btree (event_type)

## public.package_orders

### Columns
| name | type | nullable | default |
|------|------|----------|---------|
| id | uuid | NO | gen_random_uuid() |
| package_id | uuid | YES |  |
| order_id | uuid | YES |  |
| sequence_number | integer | NO |  |
| estimated_arrival | time without time zone | YES |  |
| status | text | NO | 'pending'::text |
| created_at | timestamp with time zone | YES | now() |
| updated_at | timestamp with time zone | YES | now() |

### Foreign Keys
- package_id → public.driver_packages.id

### Indexes
- package_orders_package_id_order_id_key: CREATE UNIQUE INDEX package_orders_package_id_order_id_key ON public.package_orders USING btree (package_id, order_id)
- package_orders_pkey: CREATE UNIQUE INDEX package_orders_pkey ON public.package_orders USING btree (id)
- unique_order_assignment: CREATE UNIQUE INDEX unique_order_assignment ON public.package_orders USING btree (order_id)
- idx_package_orders_order_lookup: CREATE INDEX idx_package_orders_order_lookup ON public.package_orders USING btree (order_id, package_id)
- idx_package_orders_status: CREATE INDEX idx_package_orders_status ON public.package_orders USING btree (status)

## public.profiles

### Columns
| name | type | nullable | default |
|------|------|----------|---------|
| id | uuid | NO |  |
| first_name | text | YES | ''::text |
| last_name | text | YES | ''::text |
| phone | text | YES | ''::text |
| address | text | YES |  |
| city | text | YES |  |
| postal_code | text | YES |  |
| preferences | jsonb | YES | '{}'::jsonb |
| created_at | timestamp with time zone | YES | now() |
| updated_at | timestamp with time zone | YES | now() |

### Indexes
- profiles_pkey: CREATE UNIQUE INDEX profiles_pkey ON public.profiles USING btree (id)
- idx_profiles_id: CREATE INDEX idx_profiles_id ON public.profiles USING btree (id)

## public.promotions

### Columns
| name | type | nullable | default |
|------|------|----------|---------|
| id | uuid | NO | gen_random_uuid() |
| code | text | NO |  |
| discount_type | text | NO |  |
| discount_value | numeric | NO |  |
| min_order_amount | numeric | YES |  |
| valid_from | timestamp with time zone | NO |  |
| valid_until | timestamp with time zone | NO |  |
| description | text | NO |  |
| is_active | boolean | YES | true |
| created_at | timestamp with time zone | YES | now() |
| updated_at | timestamp with time zone | YES | now() |
| color_hex | text | YES |  |

### Indexes
- promotions_code_key: CREATE UNIQUE INDEX promotions_code_key ON public.promotions USING btree (code)
- promotions_pkey: CREATE UNIQUE INDEX promotions_pkey ON public.promotions USING btree (id)

## public.roles

### Columns
| name | type | nullable | default |
|------|------|----------|---------|
| id | uuid | NO | gen_random_uuid() |
| role_name | character varying | NO |  |
| description | text | YES |  |
| created_at | timestamp with time zone | YES | now() |
| updated_at | timestamp with time zone | YES | now() |

### Indexes
- roles_pkey: CREATE UNIQUE INDEX roles_pkey ON public.roles USING btree (id)

## public.scans

### Columns
| name | type | nullable | default |
|------|------|----------|---------|
| id | uuid | NO | gen_random_uuid() |
| order_id | uuid | YES |  |
| scan_type | text | NO |  |
| scanned_by | uuid | YES |  |
| driver_id | uuid | YES |  |
| scan_location | point | YES |  |
| created_at | timestamp with time zone | YES | now() |

### Indexes
- scans_pkey: CREATE UNIQUE INDEX scans_pkey ON public.scans USING btree (id)
- idx_scans_created_at: CREATE INDEX idx_scans_created_at ON public.scans USING btree (created_at DESC)
- idx_scans_order_id: CREATE INDEX idx_scans_order_id ON public.scans USING btree (order_id)

## public.services

### Columns
| name | type | nullable | default |
|------|------|----------|---------|
| id | uuid | NO | gen_random_uuid() |
| name | character varying | NO |  |
| description | text | NO |  |
| short_description | character varying | NO |  |
| icon | text | NO |  |
| image_url | text | YES |  |
| price_starts_at | numeric | NO |  |
| price_unit | character varying | NO |  |
| features | ARRAY | NO |  |
| benefits | ARRAY | NO |  |
| service_identifier | character varying | NO |  |
| color_scheme | jsonb | NO | '{"primary": "blue", "secondary": "blue-light"}'::jsonb |
| sequence | integer | NO | 0 |
| is_popular | boolean | YES | false |
| status | boolean | YES | true |
| created_at | timestamp with time zone | YES | now() |
| updated_at | timestamp with time zone | YES | now() |
| color_hex | text | YES |  |
| icon_name | text | YES |  |

### Indexes
- services_pkey: CREATE UNIQUE INDEX services_pkey ON public.services USING btree (id)
- services_service_identifier_key: CREATE UNIQUE INDEX services_service_identifier_key ON public.services USING btree (service_identifier)
- idx_services_popular: CREATE INDEX idx_services_popular ON public.services USING btree (is_popular) WHERE (is_popular = true)
- idx_services_sequence: CREATE INDEX idx_services_sequence ON public.services USING btree (sequence)
- idx_services_status: CREATE INDEX idx_services_status ON public.services USING btree (status)

## public.spatial_ref_sys

### Columns
| name | type | nullable | default |
|------|------|----------|---------|
| srid | integer | NO |  |
| auth_name | character varying | YES |  |
| auth_srid | integer | YES |  |
| srtext | character varying | YES |  |
| proj4text | character varying | YES |  |

### Indexes
- spatial_ref_sys_pkey: CREATE UNIQUE INDEX spatial_ref_sys_pkey ON public.spatial_ref_sys USING btree (srid)

## public.stripe_customers

### Columns
| name | type | nullable | default |
|------|------|----------|---------|
| id | bigint | NO |  |
| user_id | uuid | NO |  |
| customer_id | text | NO |  |
| created_at | timestamp with time zone | YES | now() |
| updated_at | timestamp with time zone | YES | now() |
| deleted_at | timestamp with time zone | YES |  |

### Indexes
- stripe_customers_customer_id_key: CREATE UNIQUE INDEX stripe_customers_customer_id_key ON public.stripe_customers USING btree (customer_id)
- stripe_customers_pkey: CREATE UNIQUE INDEX stripe_customers_pkey ON public.stripe_customers USING btree (id)
- stripe_customers_user_id_key: CREATE UNIQUE INDEX stripe_customers_user_id_key ON public.stripe_customers USING btree (user_id)

## public.stripe_orders

### Columns
| name | type | nullable | default |
|------|------|----------|---------|
| id | bigint | NO |  |
| checkout_session_id | text | NO |  |
| payment_intent_id | text | NO |  |
| customer_id | text | NO |  |
| amount_subtotal | bigint | NO |  |
| amount_total | bigint | NO |  |
| currency | text | NO |  |
| payment_status | text | NO |  |
| status | USER-DEFINED | NO | 'pending'::stripe_order_status |
| created_at | timestamp with time zone | YES | now() |
| updated_at | timestamp with time zone | YES | now() |
| deleted_at | timestamp with time zone | YES |  |

### Indexes
- stripe_orders_pkey: CREATE UNIQUE INDEX stripe_orders_pkey ON public.stripe_orders USING btree (id)

## public.stripe_subscriptions

### Columns
| name | type | nullable | default |
|------|------|----------|---------|
| id | bigint | NO |  |
| customer_id | text | NO |  |
| subscription_id | text | YES |  |
| price_id | text | YES |  |
| current_period_start | bigint | YES |  |
| current_period_end | bigint | YES |  |
| cancel_at_period_end | boolean | YES | false |
| payment_method_brand | text | YES |  |
| payment_method_last4 | text | YES |  |
| status | USER-DEFINED | NO |  |
| created_at | timestamp with time zone | YES | now() |
| updated_at | timestamp with time zone | YES | now() |
| deleted_at | timestamp with time zone | YES |  |

### Indexes
- stripe_subscriptions_customer_id_key: CREATE UNIQUE INDEX stripe_subscriptions_customer_id_key ON public.stripe_subscriptions USING btree (customer_id)
- stripe_subscriptions_pkey: CREATE UNIQUE INDEX stripe_subscriptions_pkey ON public.stripe_subscriptions USING btree (id)

## public.stripe_user_orders

### Columns
| name | type | nullable | default |
|------|------|----------|---------|
| customer_id | text | YES |  |
| order_id | bigint | YES |  |
| checkout_session_id | text | YES |  |
| payment_intent_id | text | YES |  |
| amount_subtotal | bigint | YES |  |
| amount_total | bigint | YES |  |
| currency | text | YES |  |
| payment_status | text | YES |  |
| order_status | USER-DEFINED | YES |  |
| order_date | timestamp with time zone | YES |  |

## public.stripe_user_subscriptions

### Columns
| name | type | nullable | default |
|------|------|----------|---------|
| customer_id | text | YES |  |
| subscription_id | text | YES |  |
| subscription_status | USER-DEFINED | YES |  |
| price_id | text | YES |  |
| current_period_start | bigint | YES |  |
| current_period_end | bigint | YES |  |
| cancel_at_period_end | boolean | YES |  |
| payment_method_brand | text | YES |  |
| payment_method_last4 | text | YES |  |

## public.testimonials

### Columns
| name | type | nullable | default |
|------|------|----------|---------|
| id | uuid | NO | gen_random_uuid() |
| name | text | NO |  |
| avatar_url | text | YES |  |
| rating | integer | NO |  |
| text | text | NO |  |
| location | text | YES |  |
| is_featured | boolean | YES | false |
| sequence | integer | YES | 0 |
| created_at | timestamp with time zone | YES | now() |
| updated_at | timestamp with time zone | YES | now() |

### Indexes
- testimonials_pkey: CREATE UNIQUE INDEX testimonials_pkey ON public.testimonials USING btree (id)

## public.user_addresses

### Columns
| name | type | nullable | default |
|------|------|----------|---------|
| id | uuid | NO | gen_random_uuid() |
| user_id | uuid | YES |  |
| name | text | NO |  |
| street | text | NO |  |
| house_number | text | NO |  |
| additional_info | text | YES |  |
| city | text | NO |  |
| postal_code | text | NO |  |
| is_default | boolean | YES | false |
| created_at | timestamp with time zone | YES | now() |
| updated_at | timestamp with time zone | YES | now() |

### Indexes
- user_addresses_pkey: CREATE UNIQUE INDEX user_addresses_pkey ON public.user_addresses USING btree (id)
- idx_user_addresses_is_default: CREATE INDEX idx_user_addresses_is_default ON public.user_addresses USING btree (is_default)
- idx_user_addresses_user_id: CREATE INDEX idx_user_addresses_user_id ON public.user_addresses USING btree (user_id)

## public.user_bundle_items

### Columns
| name | type | nullable | default |
|------|------|----------|---------|
| id | uuid | NO | gen_random_uuid() |
| bundle_id | uuid | YES |  |
| item_id | uuid | YES |  |
| quantity | integer | NO |  |
| created_at | timestamp with time zone | YES | now() |

### Foreign Keys
- bundle_id → public.user_bundles.id
- item_id → public.items.id

### Indexes
- user_bundle_items_pkey: CREATE UNIQUE INDEX user_bundle_items_pkey ON public.user_bundle_items USING btree (id)
- idx_user_bundle_items_bundle_id: CREATE INDEX idx_user_bundle_items_bundle_id ON public.user_bundle_items USING btree (bundle_id)
- idx_user_bundle_items_item_id: CREATE INDEX idx_user_bundle_items_item_id ON public.user_bundle_items USING btree (item_id)

## public.user_bundles

### Columns
| name | type | nullable | default |
|------|------|----------|---------|
| id | uuid | NO | gen_random_uuid() |
| user_id | uuid | YES |  |
| name | text | NO |  |
| service_id | uuid | YES |  |
| created_at | timestamp with time zone | YES | now() |
| updated_at | timestamp with time zone | YES | now() |

### Foreign Keys
- service_id → public.services.id

### Indexes
- user_bundles_pkey: CREATE UNIQUE INDEX user_bundles_pkey ON public.user_bundles USING btree (id)
- idx_user_bundles_user_id: CREATE INDEX idx_user_bundles_user_id ON public.user_bundles USING btree (user_id)

## public.user_devices

### Columns
| name | type | nullable | default |
|------|------|----------|---------|
| id | uuid | NO | gen_random_uuid() |
| user_id | uuid | YES |  |
| device_id | character varying | YES |  |
| device_os | character varying | YES |  |
| fcm_token | text | YES |  |
| created_at | timestamp with time zone | YES | now() |
| updated_at | timestamp with time zone | YES | now() |

### Indexes
- user_devices_pkey: CREATE UNIQUE INDEX user_devices_pkey ON public.user_devices USING btree (id)

## public.user_types

### Columns
| name | type | nullable | default |
|------|------|----------|---------|
| id | uuid | NO | gen_random_uuid() |
| name | character varying | NO |  |
| status | boolean | YES | true |
| created_at | timestamp with time zone | YES | now() |
| updated_at | timestamp with time zone | YES | now() |

### Indexes
- user_types_pkey: CREATE UNIQUE INDEX user_types_pkey ON public.user_types USING btree (id)

## public.users

### Columns
| name | type | nullable | default |
|------|------|----------|---------|
| id | uuid | NO | gen_random_uuid() |
| user_identifier | integer | NO | floor(EXTRACT(epoch FROM now())) |
| name | character varying | YES |  |
| email | character varying | NO |  |
| mobile | character varying | YES |  |
| email_verified_at | timestamp with time zone | YES |  |
| is_mobile_verified | boolean | YES | false |
| password | character varying | NO |  |
| role_id | uuid | YES |  |
| device_id | character varying | YES |  |
| device_os | character varying | YES |  |
| type | integer | YES | 0 |
| user_type_id | uuid | YES |  |
| provider_name | character varying | YES |  |
| provider_id | text | YES |  |
| remember_token | character varying | YES |  |
| status | boolean | YES | false |
| verified | boolean | YES | false |
| created_at | timestamp with time zone | YES | now() |
| updated_at | timestamp with time zone | YES | now() |

### Indexes
- users_email_key: CREATE UNIQUE INDEX users_email_key ON public.users USING btree (email)
- users_pkey: CREATE UNIQUE INDEX users_pkey ON public.users USING btree (id)
- users_user_identifier_key: CREATE UNIQUE INDEX users_user_identifier_key ON public.users USING btree (user_identifier)

## public.wash_types

### Columns
| name | type | nullable | default |
|------|------|----------|---------|
| id | uuid | NO | gen_random_uuid() |
| name | text | NO |  |
| description | text | NO |  |
| price_modifier | numeric | YES |  |
| is_recommended | boolean | YES | false |
| icon_name | text | YES |  |
| sequence | integer | YES | 0 |
| created_at | timestamp with time zone | YES | now() |
| updated_at | timestamp with time zone | YES | now() |

### Indexes
- wash_types_pkey: CREATE UNIQUE INDEX wash_types_pkey ON public.wash_types USING btree (id)

## realtime.messages

### Columns
| name | type | nullable | default |
|------|------|----------|---------|
| topic | text | NO |  |
| extension | text | NO |  |
| payload | jsonb | YES |  |
| event | text | YES |  |
| private | boolean | YES | false |
| updated_at | timestamp without time zone | NO | now() |
| inserted_at | timestamp without time zone | NO | now() |
| id | uuid | NO | gen_random_uuid() |

### Indexes
- messages_pkey: CREATE UNIQUE INDEX messages_pkey ON ONLY realtime.messages USING btree (id, inserted_at)

## realtime.messages_2025_07_22

### Columns
| name | type | nullable | default |
|------|------|----------|---------|
| topic | text | NO |  |
| extension | text | NO |  |
| payload | jsonb | YES |  |
| event | text | YES |  |
| private | boolean | YES | false |
| updated_at | timestamp without time zone | NO | now() |
| inserted_at | timestamp without time zone | NO | now() |
| id | uuid | NO | gen_random_uuid() |

### Indexes
- messages_2025_07_22_pkey: CREATE UNIQUE INDEX messages_2025_07_22_pkey ON realtime.messages_2025_07_22 USING btree (id, inserted_at)

## realtime.messages_2025_07_23

### Columns
| name | type | nullable | default |
|------|------|----------|---------|
| topic | text | NO |  |
| extension | text | NO |  |
| payload | jsonb | YES |  |
| event | text | YES |  |
| private | boolean | YES | false |
| updated_at | timestamp without time zone | NO | now() |
| inserted_at | timestamp without time zone | NO | now() |
| id | uuid | NO | gen_random_uuid() |

### Indexes
- messages_2025_07_23_pkey: CREATE UNIQUE INDEX messages_2025_07_23_pkey ON realtime.messages_2025_07_23 USING btree (id, inserted_at)

## realtime.messages_2025_07_24

### Columns
| name | type | nullable | default |
|------|------|----------|---------|
| topic | text | NO |  |
| extension | text | NO |  |
| payload | jsonb | YES |  |
| event | text | YES |  |
| private | boolean | YES | false |
| updated_at | timestamp without time zone | NO | now() |
| inserted_at | timestamp without time zone | NO | now() |
| id | uuid | NO | gen_random_uuid() |

### Indexes
- messages_2025_07_24_pkey: CREATE UNIQUE INDEX messages_2025_07_24_pkey ON realtime.messages_2025_07_24 USING btree (id, inserted_at)

## realtime.messages_2025_07_25

### Columns
| name | type | nullable | default |
|------|------|----------|---------|
| topic | text | NO |  |
| extension | text | NO |  |
| payload | jsonb | YES |  |
| event | text | YES |  |
| private | boolean | YES | false |
| updated_at | timestamp without time zone | NO | now() |
| inserted_at | timestamp without time zone | NO | now() |
| id | uuid | NO | gen_random_uuid() |

### Indexes
- messages_2025_07_25_pkey: CREATE UNIQUE INDEX messages_2025_07_25_pkey ON realtime.messages_2025_07_25 USING btree (id, inserted_at)

## realtime.messages_2025_07_26

### Columns
| name | type | nullable | default |
|------|------|----------|---------|
| topic | text | NO |  |
| extension | text | NO |  |
| payload | jsonb | YES |  |
| event | text | YES |  |
| private | boolean | YES | false |
| updated_at | timestamp without time zone | NO | now() |
| inserted_at | timestamp without time zone | NO | now() |
| id | uuid | NO | gen_random_uuid() |

### Indexes
- messages_2025_07_26_pkey: CREATE UNIQUE INDEX messages_2025_07_26_pkey ON realtime.messages_2025_07_26 USING btree (id, inserted_at)

## realtime.schema_migrations

### Columns
| name | type | nullable | default |
|------|------|----------|---------|
| version | bigint | NO |  |
| inserted_at | timestamp without time zone | YES |  |

### Indexes
- schema_migrations_pkey: CREATE UNIQUE INDEX schema_migrations_pkey ON realtime.schema_migrations USING btree (version)

## realtime.subscription

### Columns
| name | type | nullable | default |
|------|------|----------|---------|
| id | bigint | NO |  |
| subscription_id | uuid | NO |  |
| entity | regclass | NO |  |
| filters | ARRAY | NO | '{}'::realtime.user_defined_filter[] |
| claims | jsonb | NO |  |
| claims_role | regrole | NO |  |
| created_at | timestamp without time zone | NO | timezone('utc'::text, now()) |

### Indexes
- pk_subscription: CREATE UNIQUE INDEX pk_subscription ON realtime.subscription USING btree (id)
- ix_realtime_subscription_entity: CREATE INDEX ix_realtime_subscription_entity ON realtime.subscription USING btree (entity)
- subscription_subscription_id_entity_filters_key: CREATE UNIQUE INDEX subscription_subscription_id_entity_filters_key ON realtime.subscription USING btree (subscription_id, entity, filters)

## storage.buckets

### Columns
| name | type | nullable | default |
|------|------|----------|---------|
| id | text | NO |  |
| name | text | NO |  |
| owner | uuid | YES |  |
| created_at | timestamp with time zone | YES | now() |
| updated_at | timestamp with time zone | YES | now() |
| public | boolean | YES | false |
| avif_autodetection | boolean | YES | false |
| file_size_limit | bigint | YES |  |
| allowed_mime_types | ARRAY | YES |  |
| owner_id | text | YES |  |

### Indexes
- buckets_pkey: CREATE UNIQUE INDEX buckets_pkey ON storage.buckets USING btree (id)
- bname: CREATE UNIQUE INDEX bname ON storage.buckets USING btree (name)

## storage.migrations

### Columns
| name | type | nullable | default |
|------|------|----------|---------|
| id | integer | NO |  |
| name | character varying | NO |  |
| hash | character varying | NO |  |
| executed_at | timestamp without time zone | YES | CURRENT_TIMESTAMP |

### Indexes
- migrations_name_key: CREATE UNIQUE INDEX migrations_name_key ON storage.migrations USING btree (name)
- migrations_pkey: CREATE UNIQUE INDEX migrations_pkey ON storage.migrations USING btree (id)

## storage.objects

### Columns
| name | type | nullable | default |
|------|------|----------|---------|
| id | uuid | NO | gen_random_uuid() |
| bucket_id | text | YES |  |
| name | text | YES |  |
| owner | uuid | YES |  |
| created_at | timestamp with time zone | YES | now() |
| updated_at | timestamp with time zone | YES | now() |
| last_accessed_at | timestamp with time zone | YES | now() |
| metadata | jsonb | YES |  |
| path_tokens | ARRAY | YES |  |
| version | text | YES |  |
| owner_id | text | YES |  |
| user_metadata | jsonb | YES |  |

### Indexes
- objects_pkey: CREATE UNIQUE INDEX objects_pkey ON storage.objects USING btree (id)
- bucketid_objname: CREATE UNIQUE INDEX bucketid_objname ON storage.objects USING btree (bucket_id, name)
- idx_objects_bucket_id_name: CREATE INDEX idx_objects_bucket_id_name ON storage.objects USING btree (bucket_id, name COLLATE "C")
- name_prefix_search: CREATE INDEX name_prefix_search ON storage.objects USING btree (name text_pattern_ops)

## storage.s3_multipart_uploads

### Columns
| name | type | nullable | default |
|------|------|----------|---------|
| id | text | NO |  |
| in_progress_size | bigint | NO | 0 |
| upload_signature | text | NO |  |
| bucket_id | text | NO |  |
| key | text | NO |  |
| version | text | NO |  |
| owner_id | text | YES |  |
| created_at | timestamp with time zone | NO | now() |
| user_metadata | jsonb | YES |  |

### Indexes
- s3_multipart_uploads_pkey: CREATE UNIQUE INDEX s3_multipart_uploads_pkey ON storage.s3_multipart_uploads USING btree (id)
- idx_multipart_uploads_list: CREATE INDEX idx_multipart_uploads_list ON storage.s3_multipart_uploads USING btree (bucket_id, key, created_at)

## storage.s3_multipart_uploads_parts

### Columns
| name | type | nullable | default |
|------|------|----------|---------|
| id | uuid | NO | gen_random_uuid() |
| upload_id | text | NO |  |
| size | bigint | NO | 0 |
| part_number | integer | NO |  |
| bucket_id | text | NO |  |
| key | text | NO |  |
| etag | text | NO |  |
| owner_id | text | YES |  |
| version | text | NO |  |
| created_at | timestamp with time zone | NO | now() |

### Indexes
- s3_multipart_uploads_parts_pkey: CREATE UNIQUE INDEX s3_multipart_uploads_parts_pkey ON storage.s3_multipart_uploads_parts USING btree (id)

## supabase_migrations.schema_migrations

### Columns
| name | type | nullable | default |
|------|------|----------|---------|
| version | text | NO |  |
| statements | ARRAY | YES |  |
| name | text | YES |  |
| created_by | text | YES |  |
| idempotency_key | text | YES |  |

### Indexes
- schema_migrations_idempotency_key_key: CREATE UNIQUE INDEX schema_migrations_idempotency_key_key ON supabase_migrations.schema_migrations USING btree (idempotency_key)
- schema_migrations_pkey: CREATE UNIQUE INDEX schema_migrations_pkey ON supabase_migrations.schema_migrations USING btree (version)

## supabase_migrations.seed_files

### Columns
| name | type | nullable | default |
|------|------|----------|---------|
| path | text | NO |  |
| hash | text | NO |  |

### Indexes
- seed_files_pkey: CREATE UNIQUE INDEX seed_files_pkey ON supabase_migrations.seed_files USING btree (path)

## vault.decrypted_secrets

### Columns
| name | type | nullable | default |
|------|------|----------|---------|
| id | uuid | YES |  |
| name | text | YES |  |
| description | text | YES |  |
| secret | text | YES |  |
| decrypted_secret | text | YES |  |
| key_id | uuid | YES |  |
| nonce | bytea | YES |  |
| created_at | timestamp with time zone | YES |  |
| updated_at | timestamp with time zone | YES |  |

## vault.secrets

### Columns
| name | type | nullable | default |
|------|------|----------|---------|
| id | uuid | NO | gen_random_uuid() |
| name | text | YES |  |
| description | text | NO | ''::text |
| secret | text | NO |  |
| key_id | uuid | YES |  |
| nonce | bytea | YES | vault._crypto_aead_det_noncegen() |
| created_at | timestamp with time zone | NO | CURRENT_TIMESTAMP |
| updated_at | timestamp with time zone | NO | CURRENT_TIMESTAMP |

### Indexes
- secrets_pkey: CREATE UNIQUE INDEX secrets_pkey ON vault.secrets USING btree (id)
- secrets_name_idx: CREATE UNIQUE INDEX secrets_name_idx ON vault.secrets USING btree (name) WHERE (name IS NOT NULL)