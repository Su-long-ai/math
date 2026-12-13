# Every class-four supplied cut is paid above the twelfth threshold

**Proof for supplied cuts; no supply theorem.** Under the
[high ninth transfer](original-high-ninth-surface-strata.md),
\(M\le n^{2+o(1)}\), \(T\ge n^{5+\delta}\) with fixed \(\delta>1/12\),
a subpower-degree family capturing \(T/n^{o(1)}\) original signed
mass would already give a family of **class-three** surfaces
with substantial mass and at least one connected ninth head.
This sharpens that transfer, not the unrestricted scalar bound.

Indeed, it remains to exclude class four. For a class-four surface
with a ninth head, \(3(4-v_i)=b_i d_i\) gives \(v_i=1\) at that
head, and \(\sum v_i\le4\). If no \(v_i\) is zero they must all be
one, and each head is a connected ninth or a triple plane. These
cases are exhausted as follows.

* [A zero order or a triple plane](../notes/support-astra63-d4-zero-fixed-order-ninth-heads.md):
  the stationary comparisons exclude the zero orders. For a triple
  plane when all orders are one, the first normal graph over the
  Fermat cubic gives three distinct poles on any surviving rational
  base. Two pole fibres supported on a fixed set already leave only
  finitely many rational-function subfields. The denominator of the
  outer cubic splits over the field of the flexes, so a rational line
  and a quadratic give the integer-anchor bound without a Thue estimate.
* [All four connected ninths](original-quartic-ninth-height-pitch.md):
  at one high primitive top the actual projected ninth has a large
  leading resultant and Ellenberg–Venkatesh gives \(LM^{1/12}\).
  Otherwise the **full** content at each head divides a fixed nonzero
  integer resultant: an identically common linear factor would supply
  a vertical component of the original surface. Two short progressions
  in two true slots then give the same cap after a different head is
  deleted. This works even for fully multi-affine equations; a fixed
  nonzero lower coefficient is not required. The original second
  crossing finishes because \(2\delta>1/6\).

The classes that had no ninth and all classes at least five were
already handled by the high transfer. The remaining cubic class
can have other heads of smaller component degree: in particular
this result does **not** reduce immediately to four connected ninths.

**Audit.** The finite [content and pitch calibration](../experiments/original_ninth_quartic_collapse.py)
checks resultant divisibility, progression lengths, the plane norm
identity, prime dilation and genuine signed fifth-scale ledgers.
It does not test geometric integrality or replace the arithmetic
or crossing arguments.
