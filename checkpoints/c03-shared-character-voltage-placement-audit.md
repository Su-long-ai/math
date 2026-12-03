# C03 checkpoint 33 — shared-character voltage transform plus row/carry placement leaves one non-isometric map

**Branch:** \`research/c03-normalization-audit\`  
**Issue:** #24  
**Status:** PROVED integration/normalization closure of the spectral side. Scalar eighth remains OPEN.

The latest integrator/C01/C02 results now close the entire character / row / exact-level normalization side **after** the endpoint-disjoint covariance has entered a genuine physical B04 voltage carrier.

The relevant exact physical theorem is the shared-character paired-B09 voltage Plancherel estimate:
\[
\boxed{
\sum_{c,\chi,\xi}
\|\widetilde B_{\chi,\xi}(c)\|^2
\le
\frac{12}{p}
\sum_{c,d}\|a_{c,d}\|^2,
}
\tag{1}
\]
where
\[
\widetilde B_{\chi,\xi}
=
\frac1{p\sqrt{p-1}}
\sum_d
a_{c,d}\,
\chi(\lambda/\mu)\,
e_p\!\left(\frac{\xi}{\alpha-1}\right).
\]

This uses:

- the **one actual physical B09 character** \(\chi\), not two invented independent Mellin indices;
- the genuine B04 voltage Fourier coordinate \(\xi\);
- the correct nonzero-level phase
  \[
  \lambda_q(\alpha)=(1-q)\alpha-\alpha^{-1},
  \qquad q=\delta/g;
  \]
- the paired-phase constant physical fibre after \((c,\alpha,\theta)\) is fixed;
- arbitrary Hilbert-valued coefficients.

C01 then proves that:

1. all original row pairs \((g,h)\) are a literal physical direct sum;
2. all exact carries are handled isometrically by the genuine row-carry Fourier transform **before** covariance;
3. the opposite B09 transition, A02 code, lifts and finite phase labels may stay as Hilbert decorations;
4. the original \(1/(N_gN_h)\) weights remain exact.

Therefore, once a genuine physical voltage projector is present,
\[
\boxed{
\text{rows + carries + B09/A02 labels + physical one-character phase}
}
\]
cost no additional power beyond the \(12/p\) spectral factor.

At
\[
p=n^{2+o(1)},
\]
(1) is
\[
\boxed{
n^{-2+o(1)}
}
\]
in squared energy.

The sole first non-isometric map is now
\[
\boxed{
\text{endpoint-disjoint row-normalized covariance}
\longrightarrow
\text{bounded-charge genuine B04 voltage carrier}.
}
\tag{2}
\]

No further phase/fibre/normalization theorem can substitute for this map.

## 1. Why the shared-character theorem solves the character-index audit

C03 checkpoint 31 and C04 checkpoint 23 prove that the physical A03/B09 branch supplies only one multiplicative character index.

That made C01's independent \((\chi,\psi)\) fourth-trace theorem non-integrable.

The shared-character theorem avoids this completely.

For fixed source chord \(c\), original row \(g\), modular level \(\delta\), and gap ratio
\[
\alpha=\frac{j(c)}{j(d)},
\]
voltage Parseval fixes \(\alpha\) exactly because
\[
\alpha\mapsto \frac1{\alpha-1}
\]
is injective.

Then
\[
\lambda_q(\alpha)
\]
is fixed. The actual physical character
\[
\chi(\lambda/\mu)
\]
therefore separates \(\mu\).

The paired-phase rigidity theorem gives
\[
(c,\lambda,\mu)\Longrightarrow \le12
\]
physical targets.

Thus the one physical character is sufficient **after** the genuine voltage Fourier coordinate has been retained.

This is stronger and more relevant than the stand-alone one-character fourth-trace bound of checkpoints 31–32.

## 2. Exact normalization ledger

Let the transition coefficient already contain
\[
a_{c,d}
=
\frac{\widetilde a_{c,d}}
{\sqrt{N_gN_h}},
\tag{3}
\]
where \(g,h\) are the original A01 rows of the two physical chords.

Then (1) gives
\[
\sum_{c,\chi,\xi}
\|\widetilde B_{\chi,\xi}(c)\|^2
\le
\frac{12}{p}
\sum_{c,d}
\frac{\|\widetilde a_{c,d}\|^2}{N_gN_h}.
\tag{4}
\]

No crossed-row population appears.

No \(p-1\) character factor appears because the character coordinate is normalized by
\[
(p-1)^{-1/2}.
\]

No voltage-frequency factor appears because the physical modular voltage delta contributes its genuine
\[
p^{-1}
\]
and Parseval handles the \(\xi\)-family.

No exact-level count appears because the carry coordinate is Fourier transformed inside each original row before the covariance is formed.

No row-pair count appears because
\[
e\mapsto(g,\delta)
\]
partitions the physical transition set.

Hence the full post-carrier spectral ledger is exact.

## 3. Why the old fixed-row fourth-trace frontier is superseded inside the carrier

C04 checkpoint 25 proves, independently, that on one fixed nonzero ordered row pair \((G,H)\), the single-character holonomy has absolute closing fibre and only
\[
O(n^3)
\]
rectangles.

That is an important geometric confirmation.

But after the physical voltage coordinate is available, (1) is stronger for integration purposes:

- it works in Hilbert energy rather than a scalar fourth-trace count;
- it already uses the actual single character;
- it gives an explicit \(1/p=n^{-2+o(1)}\) factor;
- it accepts all opposite-transition / lift / code data as Hilbert coordinates;
- C01 has already proved row/carry placement is lossless.

So the fixed-row holonomy theorem should now be treated as a control / fallback for branches where the voltage projector is unavailable, not as the main spectral estimate on the carrier branch.

## 4. The voltage projector may not be inserted artificially

The factor
\[
p^{-1}
\]
in (1) comes from an exact physical congruence
\[
1_{\{\mathcal V\equiv0\pmod p\}}
=
\frac1p
\sum_{\xi}e_p(\xi\mathcal V).
\tag{5}
\]

Evaluating the coordinate
\[
v(\alpha)=\frac1{\alpha-1}
\]
on an arbitrary transition does **not** authorize (5).

Thus it is invalid to take every endpoint-disjoint covariance atom and simply decorate it by a voltage frequency.

The physical family must genuinely satisfy the B04 path/cycle voltage constraint, or be transferred to a path/cycle carrier for which such a constraint is part of the actual return identity.

This is the exact remaining structural interface.

## 5. What current synchronized-book geometry already supplies

C04's Cartesian-wedge theorem gives a physical row-normalized wedge
\[
s-r-u
\]
and switches it bijectively to two synchronized rooted B09 books.

C03 checkpoint 25 proves that the two book levels
\[
m_s,\ m_u
\]
determine the full role-switched B04 triangle level vector
\[
(-m_s,\ m_s-m_u,\ m_u),
\]
and that fixing the actual closing level makes a fixed-prefix / fixed-voltage physical closing fibre
\[
M^{o(1)}.
\]

C02's multi-level B04 theorem proves that for a genuine physical path
\[
\mathcal V_{\rm multi}
=
\sum_e \varepsilon_e t_e\frac{r_e}{h_e}
\tag{6}
\]
is the exact all-unity return voltage.

Therefore the needed carrier already exists locally.

What is not yet proved is a **mass-preserving / bounded-charge transfer** from the full endpoint-disjoint covariance into such wedges/paths.

## 6. Required transfer theorem

A sufficient theorem has the following form.

Let
\[
\mathcal A
\]
be the live endpoint-disjoint covariance atom family with positive row weight
\[
\nu(r)=\frac1{N_gN_h}.
\]

Construct a physical voltage carrier family
\[
\mathcal P
\]
and a charging relation
\[
r\rightsquigarrow P
\]
such that:

1. every charged \(P\) is a genuine B04 multi-level path/cycle with its real voltage coordinate;
2. every covariance atom is charged to at least one \(P\), except a separately paid branch;
3. every atom is charged to at most
   \[
   M^{o(1)}
   \]
   carriers;
4. carrier weights preserve the original reciprocal row factors up to
   \[
   M^{o(1)};
   \]
5. either
   \[
   \mathcal V_{\rm multi}(P)\equiv0\pmod p
   \]
   and the shared-character theorem applies, or the nonzero-voltage branch carries a genuine return-germ invariant with subpower closing fibre.

With such a theorem, all subsequent spectral placement is already paid by (1) and C01.

## 7. Exact branch dichotomy to target

The highest-value decomposition is now:

### Zero-voltage carrier branch

For genuine carrier paths satisfying
\[
\mathcal V_{\rm multi}\equiv0\pmod p,
\]
apply the shared-character voltage transform.

After row/carry placement,
\[
\boxed{
\text{zero-voltage spectral energy}
\le
n^{-2+o(1)}
\times
\text{physical input energy}.
}
\tag{7}
\]

### Nonzero-voltage branch

If a supercritical family avoids the zero-voltage carrier, keep
\[
\mathcal V_{\rm multi}\ne0
\]
as the non-coboundary return coordinate.

C02/C04 already prove:

- fixed prefix + fixed voltage + retained closing exact level has \(M^{o(1)}\) physical closings;
- B04 multiplier/canonical shape has finite fibre after the full canonical label is fixed;
- multi-level voltage is a genuine path invariant, not a coboundary.

Thus a nonzero-voltage excess must come from aggregation across many voltage / canonical states, not one large closing fibre.

## 8. Consequence for C03

The following C03 concerns are now closed:

- \(n^{-4}\) normalization ambiguity;
- phase/code slice multiplicity;
- character-index dimensionality once physical voltage is retained;
- original row-pair aggregation;
- exact carry aggregation;
- paired B09 physical phase fibre;
- fixed-row single-character closing geometry.

The only open normalization/integration concern is whether the voltage carrier can be reached with bounded charge from the actual covariance.

This is no longer an analytic normalization problem. It is the final structural placement theorem.

## 9. Successor

Do not spend more work on:

- independent two-character averages;
- one-character quotient rooted closing;
- row/carry direct sums;
- \(z\)- or exact-level Fourier gauges;
- fixed affine-centre fibres.

Instead attack (2) directly.

First attempt:

> start from the row-normalized Cartesian wedge / synchronized-book map, write the exact charge from an endpoint-disjoint covariance atom into a length-two or length-three multi-level B04 carrier, and compute both forward and reverse multiplicities with the original row weights.

If bounded charge fails, isolate the exact failure branch. That branch is then the only legitimate successor.

## 10. Verdict

**SPECTRAL SIDE:** normalization-ready at \(12/p\) once a genuine physical voltage projector exists.

**ROW/CARRY SIDE:** isometric / direct-sum.

**ONLY LIVE INTERFACE:** covariance \(\to\) genuine voltage carrier with bounded charge, plus the complementary nonzero-voltage return-germ branch.
