# C01 checkpoint — subcritical exact-score energy forces nonzero cross-port integer curvature on the broad-shift star

**Status: PROVED cross-port exact-curvature reduction. Scalar eighth remains OPEN at arithmetic elimination of the nonzero-curvature configurations.**

The previous checkpoint couples the whole broad critical shift menu to literal left/right outer score translations.

For one critical physical group shift a, let

  m_a^L(U)

count left correspondence edges with exact outer score translation U, and

  m_a^R(V)

count right correspondence edges with exact outer score translation V.

Both totals are K^{1-o(1)}.

Pair one left edge and one right edge carrying the SAME physical shift a. Define the exact cross-port curvature

  boxed{ W = U - V. }

The shift a cancels in the complete physical word label, but W is a literal integer difference of exact score translations.

This checkpoint proves that the zero-curvature configurations W=0 are globally controlled by the same additive energy of the synchronized strip score set.

Therefore, unless exact score energy is already near maximal and routed to integer BSG, almost all broad-shift double-port mass has W != 0.

---

## 1. Double-port configuration count

Fix one terminal partner center-pair f and one common critical shift set A_f with

  |A_f| >= K/L,

where L=K^{o(1)}.

For every a in A_f, the left and right correspondence graphs satisfy

  E_a^L := sum_U m_a^L(U) >= K/L,
  E_a^R := sum_V m_a^R(V) >= K/L.

Choose independently one left edge and one right edge with the same a.

The number of double-port configurations at shift a is

  E_a^L E_a^R >= K^2/L^2.

Summing a:

  boxed{
  N_tot
  := sum_a E_a^L E_a^R
  >= K^3/L^3
  = K^{3-o(1)}.
  }

Every configuration has genuine physical provenance on the same exact-h, fixed-p-row, root-private synchronized strip.

---

## 2. Zero curvature is an exact score parallelogram

A left edge (s,s') contributes

  U = S(s')-S(s).

A right edge (u,u') contributes

  V = S(u')-S(u).

Thus

  W=0

is exactly

  S(s')-S(s) = S(u')-S(u),

or

  S(s)+S(u') = S(s')+S(u).

So W=0 is a literal additive parallelogram in the integer exact score set of the strip.

No modular replacement or Fourier variable is involved.

---

## 3. Zero-curvature mass over all critical shifts is bounded by exact score energy

For one shift a, the number of W=0 double-port configurations is

  Z_a = sum_U m_a^L(U) m_a^R(U).

Fix one exact U.

Different critical shifts have disjoint left correspondence edge sets, hence

  sum_a m_a^L(U) <= r_S(U),

where

  r_S(U)=#{(R,R'): S(R')-S(R)=U}.

The same bound holds on the right:

  sum_a m_a^R(U) <= r_S(U).

Therefore, by positivity,

  sum_a m_a^L(U)m_a^R(U)
  <= (sum_a m_a^L(U))(sum_a m_a^R(U))
  <= r_S(U)^2.

Summing U gives the exact global bound

  boxed{
  N_0
  := sum_a Z_a
  <= sum_U r_S(U)^2
  = E_+(S_strip).
  }

This is the cross-port analogue of the previous all-shift within-port energy inequality.

---

## 4. Any fixed-power score-energy deficit makes nonzero curvature dominant

Assume for some fixed delta>0

  E_+(S_strip) <= K^{3-delta}.

Then Sections 1 and 3 give

  N_0 / N_tot
  <= L^3 K^{-delta}
  = K^{-delta+o(1)}.

Hence

  boxed{
  N_{W!=0}
  = N_tot-N_0
  >= (1-K^{-delta+o(1)}) K^{3-o(1)}.
  }

So the non-BSG broad-shift branch is overwhelmingly a genuinely nonzero exact-curvature branch.

---

## 5. Most individual critical shifts are also nonzero-curvature rich

Let

  Z_a = sum_U m_a^L(U)m_a^R(U)

as above.

Call a bad if

  Z_a >= K^{-delta/3} E_a^L E_a^R.

Every bad a contributes at least

  K^{-delta/3} K^2/L^2

to N_0.

Since N_0<=K^{3-delta}, the number of bad shifts is at most

  L^2 K^{1-2delta/3}.

The critical menu has size K/L.

Therefore

  boxed{
  K^{1-o(1)}
  }

critical shifts satisfy

  Z_a <= K^{-delta/3} E_a^L E_a^R.

For each such shift, a 1-K^{-delta/3} fraction of its double-port physical configurations have W != 0.

Thus the nonzero-curvature conclusion is not carried by a few exceptional a-values.

---

## 6. Exact meaning of the nonzero curvature

All strip records lie in the same fixed original p-row on the relevant upper shore.

Therefore every exact outer translation U and V is divisible by p.

Hence

  W = p omega

for one nonzero integer omega on the W!=0 branch.

No q-divisibility is claimed: equality of the CP73 group shift is a genuine voltage/phase condition, not equality of q-column differences.

This distinction is important. The current theorem supplies a nonzero characteristic-zero p-lift curvature, not a fake pq-holonomy.

---

## 7. Exhaustive terminal split

For every fixed delta>0, the broad critical-shift terminal star now has one of two forms.

### A. Near-max exact-score energy

  E_+(S_strip) >= K^{3-delta-o(1)}.

This is routed to the existing integer-BSG / exact-score structured carrier branch.

### B. Nonzero cross-port exact curvature

There are K^{3-o(1)} genuine double-port correspondence configurations, on K^{1-o(1)} physical shifts a, with

  W=U-V !=0

for a 1-o(1) fraction at the relevant fixed-power scale.

The group shift cancels in the full word label, while W remains an exact integer observable.

---

## 8. Successor

Branch B is the clean characteristic-zero object to eliminate next.

For one nonzero-curvature configuration retain:

- the fixed exact level h;
- the fixed original p-row pair;
- the partner center-pair f;
- the genuine physical group translation a;
- one left translated-label correspondence edge;
- one right translated-label correspondence edge;
- the exact scalar W=U-V !=0.

Useful next outcomes are:

1. fixed W (or one divisor/height class of W) plus the physical label equations has bounded-degree exact carrier;
2. broad W forces a divisor/resultant saving or a third native prime;
3. an explicit synchronized physical counterfamily realizes K^{3-o(1)} such nonzero-curvature configurations, disproving the hoped-for strip expansion route.

Zero-curvature configurations need no further generic analysis outside the already-routed exact-score BSG branch.

No global STATUS.md or HANDOFF.md edit is made.