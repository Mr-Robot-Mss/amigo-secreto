BEGIN;
CREATE OR REPLACE FUNCTION public.polluelos_reveal_once(p_id integer)
RETURNS jsonb LANGUAGE plpgsql SECURITY INVOKER SET search_path = '' AS $$
DECLARE r integer; n text;
BEGIN
  UPDATE public.polluelos SET revealed_at = now()
  WHERE id = p_id AND revealed_at IS NULL
  RETURNING recipient_id INTO r;
  IF NOT FOUND THEN RETURN NULL; END IF;
  SELECT name INTO n FROM public.polluelos WHERE id = r;
  RETURN jsonb_build_object('name', n);
END;
$$;
REVOKE ALL ON FUNCTION public.polluelos_reveal_once(integer) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.polluelos_reveal_once(integer) TO service_role;
-- Eliminar la ruta anterior para que no pueda volver a revelar resultados.
DROP FUNCTION IF EXISTS public.polluelos_reveal(integer,text);
COMMIT;
NOTIFY pgrst, 'reload schema';
