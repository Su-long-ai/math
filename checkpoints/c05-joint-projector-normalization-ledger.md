> **RETRACTED — normalization double count.**
>
> The conclusion below that the joint holonomy support bound gains an
> additional factor \(1/[p(p-1)]\) is false.  The normalized
> Fourier/character average
> \[
> \frac1{p(p-1)}\sum_{\chi,\xi}\|A_{\chi,\xi}\|_{S_4}^4
> \]
> expands **exactly** to the weighted rectangle count satisfying
> \(H_{\mathcal W}=0\) and \(H_\nu=1\).  The sums over the \(p(p-1)\)
> frequencies cancel the projector normalizations.  Therefore C02's
> support bound is
> \[
> M^{o(1)}\beta\mu^3
> \]
> (plus the explicit exceptional term), **not**
> \(M^{o(1)}\beta\mu^3/[p(p-1)]\).
>
> This is confirmed by C02 checkpoint 45, equation (34):
> \[
> \frac1{p(p-1)}\sum_{\chi,\xi}
> \|A_{\chi,\xi}^{\rm multi}\|_{S_4}^4
> \ll \beta\mu^3+n^2\beta^2\mu^2.
> \]
> The genuine target-scale saving comes from the physical atom cap
> \(\beta=n^{-2+o(1)}\), not from dividing the already-expanded holonomy
> count by the projector sizes a second time.
>
> The useful parts retained from this file are only the exact raw row-weight
> transport and the identification of the proof-order gap.  Sections 5--7
> below are superseded by this correction.
>
# C05 checkpoint 11 — the genuine joint projectors close the common-boundary exponent ledger

**Status: PROVED normalization/exponent ledger conditional only on character-preserving amplification. Scalar eighth remains OPEN.**

Issue: #26.  
Branch: \`research/c05-interface-integration\`.

The newest C02 two-port theorem proves the coordinate-correct support fact:

\[
\boxed{
\text{three decorated two-port edges}
+
H_{\mathcal W}=0
+
H_\nu=1
\Longrightarrow
M^{o(1)}
\text{ fourth decorated edges},
}
\tag{1}
\]

where

- \(H_{\mathcal W}=0\) is the **genuine multilevel B04 zero-voltage holonomy**;
- \(H_\nu=1\) is the holonomy of the **one actual A03/B09 character**
  \[
  \nu=\lambda/\mu.
  \]

Its weighted corollary is

\[
\boxed{
\Theta_{\rm hol}^{\rm raw}
\ll
M^{o(1)}\beta\mu^3
}
\tag{2}
\]

for decorated-edge weights \(0\le w(e)\le\beta\) and total edge mass
\(\mu=\sum_e w(e)\).

This checkpoint puts (2) into the exact C04/C01 amplified row-normalized
scale.

The conclusion is strong:

> **there is no remaining exponent or normalization obstruction on the
> genuine zero-voltage / one-character branch.**

If the C04 common-boundary lower bound is produced **before losing the
physical A03/B09 character**, then the genuine projector factors
\(1/p\) and \(1/(p-1)\) make the C02 upper bound smaller than the amplified
lower bound by the fixed power already present in the hypothetical bad
cell.

The only missing arrow is now a proof-order statement:

\[
\boxed{
\text{character mode}
\longrightarrow
\text{Cartesian wedge}
\longrightarrow
\text{two-port common boundary}
}
\]

must be carried out without replacing the character-twisted coefficients by
their positive absolute values.

No new fibre theorem is needed.

---

## 1. Raw fixed-\((p,t)\) row mass

Use C04 checkpoint 12.

For one genuine first prime \(p\) and one nonzero exact level \(t\), define
the endpoint-disjoint original row-normalized mass

\[
\boxed{
S
=
\sum_{g\ne h}
\frac{A_{g,h}}{N_gN_h}.
}
\tag{3}
\]

The integrated local record bound is

\[
C_g(t)\le D N_g,
\qquad
D=M^{o(1)}.
\]

C04 proves the genuine weighted Cartesian wedge lower bound

\[
\mathcal P_{\rm cross}
\ge
\frac{S^2}{D n^2}
-
KS,
\qquad
K=M^{o(1)}.
\tag{4}
\]

On a fixed-power bad cell

\[
\boxed{
S\ge n^{2+\eta-o(1)}
}
\tag{5}
\]

with fixed \(\eta>0\), the linear term is negligible and

\[
\boxed{
\mathcal P_{\rm cross}
\ge
M^{-o(1)}\frac{S^2}{n^2}.
}
\tag{6}
\]

Every wedge monomial keeps the exact original weight

\[
\frac1{N_g^2N_hN_k}.
\]

---

## 2. Two-port role split keeps the same weight

C02's deterministic two-port split sends a polynomial fraction of
\(\mathcal P_{\rm cross}\) to genuine length-two B04 walks.

For one walk

\[
W=(e_1,e_2)
\]

coming from original atom pairs \((r,s)\), \((r,u)\), define the decorated
edge weights

\[
\boxed{
w(e_1)=\frac1{N_{g(r)}N_{g(s)}},
\qquad
w(e_2)=\frac1{N_{g(r)}N_{g(u)}}.
}
\tag{7}
\]

Then exactly

\[
\boxed{
w(W)=w(e_1)w(e_2)
=
\frac1{N_{g(r)}^2N_{g(s)}N_{g(u)}}.
}
\tag{8}
\]

Thus the two-port carrier does not change the original reciprocal row
normalization.

Let

\[
\mu:=\sum_{e\in\mathcal E_{\rm port}}w(e)
\]

over the selected decorated edge family.

Every decorated edge is the deterministic role-switch image of one
endpoint-disjoint original atom, up to only the fixed finite port/orientation
convention. Therefore

\[
\boxed{
\mu\ll S.
}
\tag{9}
\]

Also, trivially,

\[
\boxed{
\beta:=\max_e w(e)\le1.
}
\tag{10}
\]

The sharper fact \(N_g,N_h\ge2\) on a nonzero record gives an absolute
improvement, but it is not needed.

---

## 3. Common-boundary amplification

C01's weighted common-boundary amplification buckets the two-port walks by
their ordered graph boundary \((a,b)\).

If \(\mathcal P\) is the selected walk mass, weighted Cauchy gives

\[
\Theta
\ge
\frac{\mathcal P^2}{n^2}
-
\mathcal P.
\tag{11}
\]

On the fixed-power branch (5), using (6), the diagonal term is negligible:

\[
\boxed{
\Theta
\ge
M^{-o(1)}
\frac{S^4}{n^6}.
}
\tag{12}
\]

A monomial in \(\Theta\) is a genuine four-edge two-port common-boundary
word and its weight is exactly

\[
\boxed{
\prod_{i=1}^4 w(e_i).
}
\tag{13}
\]

No hidden row factor appears between (3) and (13).

---

## 4. C02 joint-holonomy closing bound

On the genuine generic carrier, C02 proves:

\[
H_{\mathcal W}=0,\qquad H_\nu=1
\]

plus three decorated edges leave only \(M^{o(1)}\) choices for the fourth.

Therefore

\[
\boxed{
\Theta_{\rm hol}^{\rm raw}
\ll
M^{o(1)}\beta\mu^3
\ll
M^{o(1)}S^3.
}
\tag{14}
\]

If this were the whole estimate, it would not beat (12).  The crucial point
is that (14) is a **support count after two genuine Fourier projectors**.

---

## 5. Both projector normalizations are physical

### Voltage

On the zero-multilevel-voltage branch,

\[
\boxed{
1_{\{\mathcal V_{\rm multi}=0\}}
=
\frac1p
\sum_{\xi\in\mathbf F_p}
e_p(\xi\mathcal V_{\rm multi}).
}
\tag{15}
\]

C08's audit shows this \(1/p\) may be used **only** on a genuine physical
zero-voltage carrier.  The present branch is exactly such a carrier.

### Multiplicative character

A03's centered-residue inversion is

\[
\boxed{
1_{\{W_\square=w\}}
=
\frac1{p-1}
\sum_\chi
\chi(W_\square)\overline{\chi(w)}.
}
\tag{16}
\]

The same physical character becomes B09's diagonal phase

\[
\boxed{
\chi(\lambda)\overline{\chi(\mu)}
=
\chi(\nu),
\qquad
\nu=\lambda/\mu.
}
\tag{17}
\]

Thus there is exactly one factor \(1/(p-1)\), not two.

Consequently the correctly normalized joint spectral four-edge quantity has
the upper bound

\[
\boxed{
\Theta_{\rm hol}^{\rm spec}
\ll
\frac{M^{o(1)}}{p(p-1)}
\beta\mu^3.
}
\tag{18}
\]

Using (9)--(10),

\[
\boxed{
\Theta_{\rm hol}^{\rm spec}
\ll
\frac{M^{o(1)}S^3}{p(p-1)}.
}
\tag{19}
\]

---

## 6. Critical first-prime scale closes the exponent

On the live first-prime band,

\[
\boxed{
p=n^{2+o(1)}.
}
\tag{20}
\]

Therefore

\[
p(p-1)=n^{4+o(1)}
\]

and (19) becomes

\[
\boxed{
\Theta_{\rm hol}^{\rm spec}
\ll
M^{o(1)}
\frac{S^3}{n^4}.
}
\tag{21}
\]

Compare with the amplified lower scale (12):

\[
\frac{
\Theta_{\rm hol}^{\rm spec}
}{
S^4/n^6
}
\ll
M^{o(1)}
\frac{n^2}{S}.
\tag{22}
\]

On the bad cell (5),

\[
\boxed{
\frac{n^2}{S}
\le
n^{-\eta+o(1)}.
}
\tag{23}
\]

Hence

\[
\boxed{
\Theta_{\rm hol}^{\rm spec}
=
o\!\left(
\frac{S^4}{n^6}
\right)
}
\tag{24}
\]

by a genuine fixed power.

So **if** the lower bound (12) is a lower bound for this same normalized
joint spectral quantity, the zero-voltage/shared-character branch is
contradictory and therefore paid.

There is no missing factor \(G,H\), number of rows, crossed level,
exact carry, or endpoint replication in this exponent comparison.

---

## 7. Why the two projector factors must not be omitted

The arithmetic is diagnostic.

Without the spectral normalization, C02 only gives

\[
S^3
\]

against the amplified scale

\[
S^4/n^6,
\]

which would require the impossible regime

\[
S\gg n^6.
\]

With only one of the two projectors, the upper bound is roughly

\[
S^3/n^2,
\]

which compared with \(S^4/n^6\) still requires

\[
S\gg n^4.
\]

With **both** the real voltage and the one real character projector,

\[
S^3/n^4
\]

is enough as soon as

\[
S\gg n^2.
\]

That is exactly the supercritical threshold already produced by the scalar
inverse.

Thus the proof needs both genuine coordinates, but no invented second
character.

---

## 8. The exact remaining proof-order gap

C04 checkpoint 12 and C01's common-boundary amplification are currently
stated for the **positive** endpoint-disjoint row mass \(S\).

In obtaining that positive mass, the existing proof has already discarded
the A03/B09 character phase by taking absolute values.

Therefore (12) presently lower-bounds

\[
\Theta_{\rm positive},
\]

whereas (18) upper-bounds

\[
\Theta_{\rm joint\ spectral}.
\]

One cannot infer

\[
\Theta_{\rm joint\ spectral}
\gg
\Theta_{\rm positive}
\]

from support alone.  Matching examples can place almost all positive mass
outside one character holonomy.

This is now the **only** missing interface on the generic zero-voltage
branch.

---

## 9. Correct successor: character-preserving amplification

Return to A03's exact character-twisted collision form

\[
\mathcal C_{p,t}(\chi)
=
\sum_{e_0,e_1}
\lambda_{e_0}\lambda_{e_1}
E_{e_0}\overline{E_{e_1}}
\chi(W_\square(e_0,e_1)).
\tag{25}
\]

A03 proves that the physical complex weight and the character factor split
on the same switching chords **before any absolute value**.

The next theorem should redo the C04/C01 amplification in this order:

\[
\boxed{
\text{fix/average the genuine }\chi
\;\to\;
\text{row-normalized Cartesian square}
\;\to\;
\text{two-port split}
\;\to\;
\text{common-boundary square}
\;\to\;
H_\nu=1.
}
\tag{26}
\]

The desired lower bound is the character-preserving analogue of (12):

\[
\boxed{
\frac1{p-1}
\sum_\chi
\Theta_{\chi,0}
\gtrsim
M^{-o(1)}
\frac{S_{\rm bad}^4}{n^6},
}
\tag{27}
\]

or an equivalent fourth-moment inequality for the actual bad scalar
character mode.

Once (27) is proved, equations (18)--(24) close the genuine zero-voltage
branch immediately.

---

## 10. Verdict

**PROVED:** all normalization/exponent factors after the joint physical
projectors.  At \(p\asymp n^2\), the genuine \(1/p\) voltage projector and
the genuine \(1/(p-1)\) A03/B09 character projector supply exactly the
\(n^{-4+o(1)}\) needed to beat common-boundary amplification whenever
\(S\ge n^{2+\eta}\).

**NOT PROVED:** the current positive C04 amplification retains enough of the
physical character-mode mass.  That is a proof-order issue, not a fibre,
row-placement, or exponent issue.

**NEXT:** character-preserving row-normalized Cartesian/common-boundary
amplification.  Do not prove another local closing fibre.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
