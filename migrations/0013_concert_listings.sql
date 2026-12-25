-- Club concert listings: who puts the show on, when it starts, and where the
-- facts come from. ticket_url is the page that sells the ticket; source_url is
-- the club's own page for the show, used when tickets are sold at the door or
-- are not on sale yet. ticket_status: NULL (nothing special), 'free',
-- 'sold_out', 'door'.
ALTER TABLE concerts ADD COLUMN organiser TEXT;
ALTER TABLE concerts ADD COLUMN start_time TEXT;
ALTER TABLE concerts ADD COLUMN ticket_status TEXT;
ALTER TABLE concerts ADD COLUMN source_url TEXT;
