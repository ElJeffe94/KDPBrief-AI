-- Aceso Peptides — Product Seed Data
-- Run after 001_initial_schema.sql

-- Insert products
with cat_bpc as (select id from categories where slug = 'bpc'),
     cat_tb as (select id from categories where slug = 'tb-500'),
     cat_serm as (select id from categories where slug = 'sermorelin'),
     cat_ghrp as (select id from categories where slug = 'ghrps')

insert into products
  (product_id, name, slug, category_id, description, short_description,
   purity, molecular_weight, molecular_formula, cas_number, sequence,
   batch_number, featured, active)
values
  -- BPC-157
  ('ACE-001', 'BPC-157', 'bpc-157',
   (select id from cat_bpc),
   E'BPC-157 (Body Protective Compound-157) is a pentadecapeptide consisting of 15 amino acids. It is a partial sequence of body protection compound (BPC) that is discovered in and isolated from human gastric juice.\n\nThis research compound is supplied as a lyophilised (freeze-dried) powder for reconstitution. Each vial contains accurately weighed peptide with purity verified by HPLC analysis.\n\nFor research purposes only. Not for human consumption.',
   'Pentadecapeptide. 15 amino acid sequence isolated from gastric juice.',
   '99.1%', '1419.53 g/mol', 'C62H98N16O22', '137525-51-0', 'GEPPPGKPADDAGLV',
   'ACE-001-B240115', true, true),

  -- TB-500
  ('ACE-002', 'TB-500', 'tb-500',
   (select id from cat_tb),
   E'TB-500 is a synthetic version of Thymosin Beta-4, a naturally occurring peptide present in virtually all human and animal cells. TB-500 is the portion of thymosin beta-4 responsible for most of its biological activity.\n\nThis research compound is supplied as a lyophilised (freeze-dried) powder. Purity verified by HPLC and mass spectrometry.\n\nFor research purposes only. Not for human consumption.',
   'Synthetic analogue of Thymosin Beta-4. 43 amino acid sequence.',
   '98.7%', '4963.44 g/mol', 'C212H350N56O78S', '107761-42-2', 'LKKTETQ (partial)',
   'ACE-002-B240201', true, true),

  -- Sermorelin
  ('ACE-003', 'Sermorelin', 'sermorelin',
   (select id from cat_serm),
   E'Sermorelin (GHRH 1-29) is a synthetic analogue of the endogenous peptide growth hormone releasing hormone (GHRH), consisting of the first 29 amino acids of endogenous GHRH.\n\nThis research compound is supplied as a lyophilised (freeze-dried) powder for reconstitution. Purity verified by HPLC analysis with certificate of analysis included.\n\nFor research purposes only. Not for human consumption.',
   'GHRH analogue. 29 amino acid synthetic peptide.',
   '99.3%', '3357.93 g/mol', 'C149H246N44O42S', '86168-78-7', null,
   'ACE-003-B240110', true, true),

  -- GHRP-6
  ('ACE-004', 'GHRP-6', 'ghrp-6',
   (select id from cat_ghrp),
   E'GHRP-6 (Growth Hormone Releasing Peptide-6) is a hexapeptide with the amino acid sequence His-D-Trp-Ala-Trp-D-Phe-Lys-NH2. It is one of several synthetic met-enkephalin analogues.\n\nSupplied as a lyophilised powder with full analytical testing documentation. Certificate of analysis available for each batch.\n\nFor research purposes only. Not for human consumption.',
   'Hexapeptide growth hormone releasing compound. 6 amino acid sequence.',
   '98.9%', '873.04 g/mol', 'C46H56N12O6', '87616-84-0', 'His-D-Trp-Ala-Trp-D-Phe-Lys-NH2',
   'ACE-004-B240205', false, true),

  -- GHRP-2
  ('ACE-005', 'GHRP-2', 'ghrp-2',
   (select id from cat_ghrp),
   E'GHRP-2 is a synthetic hexapeptide which activates the ghrelin/GH secretagogue receptor. Unlike GHRP-6, GHRP-2 does not cause an increase in appetite in research models.\n\nSupplied as a lyophilised powder with full analytical testing documentation.\n\nFor research purposes only. Not for human consumption.',
   'Synthetic hexapeptide ghrelin/GH secretagogue receptor activator.',
   '99.0%', '817.94 g/mol', 'C45H55N9O6', '158861-67-7', 'D-Ala-D-2-Nal-Ala-Trp-D-Phe-Lys-NH2',
   'ACE-005-B240212', false, true),

  -- CJC-1295 No DAC
  ('ACE-006', 'CJC-1295 (No DAC)', 'cjc-1295-no-dac',
   (select id from cat_serm),
   E'CJC-1295 Without DAC (Drug Affinity Complex) is a modified GHRH analogue. Without the DAC, this peptide has a much shorter half-life compared to its DAC version, more closely mimicking the pulsatile nature of endogenous GHRH.\n\nSupplied as a lyophilised powder with comprehensive analytical data.\n\nFor research purposes only. Not for human consumption.',
   'Modified GHRH analogue without drug affinity complex.',
   '98.5%', '3367.14 g/mol', 'C152H252N42O42', '863288-34-0', null,
   'ACE-006-B240208', false, true)

on conflict (slug) do nothing;

-- Insert variants
insert into variants (product_id, name, sku, price, stock_quantity, low_stock_threshold)
select p.id, v.name, v.sku, v.price, v.stock_quantity, v.low_stock_threshold
from products p
cross join (values
  ('ACE-001', '5mg',  'ACE-001-5MG',  3499, 50, 10),
  ('ACE-001', '10mg', 'ACE-001-10MG', 5999, 30, 5),
  ('ACE-002', '5mg',  'ACE-002-5MG',  4499, 40, 10),
  ('ACE-002', '10mg', 'ACE-002-10MG', 7999, 20, 5),
  ('ACE-003', '2mg',  'ACE-003-2MG',  2999, 60, 15),
  ('ACE-003', '5mg',  'ACE-003-5MG',  5499, 35, 8),
  ('ACE-004', '5mg',  'ACE-004-5MG',  2499, 80, 20),
  ('ACE-004', '10mg', 'ACE-004-10MG', 3999, 45, 10),
  ('ACE-005', '5mg',  'ACE-005-5MG',  2499, 70, 15),
  ('ACE-005', '10mg', 'ACE-005-10MG', 3999, 40, 10),
  ('ACE-006', '2mg',  'ACE-006-2MG',  3299, 45, 10),
  ('ACE-006', '5mg',  'ACE-006-5MG',  6499, 25, 5)
) as v(product_id_ref, name, sku, price, stock_quantity, low_stock_threshold)
where p.product_id = v.product_id_ref
on conflict (sku) do nothing;

-- Sample coupon
insert into coupons (code, discount_type, discount_value, min_order_amount, max_uses, active)
values ('RESEARCH10', 'percentage', 10, 2000, 100, true)
on conflict (code) do nothing;
