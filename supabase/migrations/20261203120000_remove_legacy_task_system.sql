-- Retire the standalone task board and task-derived automation while preserving
-- projects, SEO workflows/review history, reports, finance, and client records.

delete from public.freelance_hq_ai_pending_actions
where action_type = 'create_tasks';

alter table public.freelance_hq_ai_pending_actions
  drop constraint if exists freelance_hq_ai_pending_actions_action_type_check;
alter table public.freelance_hq_ai_pending_actions
  add constraint freelance_hq_ai_pending_actions_action_type_check
  check (action_type in ('create_invoice', 'create_project', 'create_seo_report'));

drop trigger if exists freelance_hq_review_tasks_after_assignment
  on public.freelance_hq_seo_module_assignments;
drop trigger if exists freelance_hq_review_tasks_after_save
  on public.freelance_hq_seo_review_cycles;
drop trigger if exists freelance_hq_review_task_category_before_insert
  on public.freelance_hq_tasks;

alter table public.freelance_hq_technical_issues
  drop column if exists fix_task_id;

drop function if exists public.freelance_hq_review_task_trigger();
drop function if exists public.freelance_hq_review_task_category_default();
drop function if exists public.freelance_hq_sync_review_task(uuid, text);
drop function if exists public.freelance_hq_seo_bot_queue(text);
drop function if exists public.freelance_hq_seo_bot_record(text, uuid, date, text, text, text);

drop table if exists
  public.freelance_hq_task_focus,
  public.freelance_hq_task_time_entries,
  public.freelance_hq_task_notes,
  public.freelance_hq_idle_task_claims,
  public.freelance_hq_idle_task_templates,
  public.freelance_hq_admin_workflow_settings,
  public.freelance_hq_admin_work_items,
  public.freelance_hq_member_presence,
  public.freelance_hq_seo_bot_results,
  public.freelance_hq_seo_bot_jobs,
  public.freelance_hq_seo_bots,
  public.freelance_hq_tasks,
  public.freelance_hq_stages
  cascade;
