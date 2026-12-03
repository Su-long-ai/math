# C02 checkpoint — fixed-level true-state plane budget and the broad-plane concentration inverse

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED fixed-level same-record budget and quantitative inverse for the live four-state broad-plane residual. Scalar eighth remains OPEN.

The current owner routing asks C02 to stop refining forgotten-code Jacobians and instead preserve the genuine fixed-level near-saturation line in the **actual four-state measure**.

This checkpoint does that.

Fix one good critical prime
\[
p=n^{2+o(1)}
\]
and one exact nonzero original level
\[
t\ne0.
\]
In an original row-denominator dyadic
\[
N_g\asymp G,
\]
let
\[
U_C(t;G)
\]
denote the number of actual retained four-root records at this exact level whose alternate pair-score plane is \(C\).

The key fixed-level budget is
\[
\boxed{
\sum_C U_C(t;G)\le n^{2+o(1)}.
}
\tag{1}
\]

Thus if
\[
U_C\asymp U
\]
on a dyadic plane family, the number of active planes is
\[
\boxed{
L_U(t;G)\le n^{2+o(1)}/U.
}
\tag{2}
\]

This is stronger than the all-carry plane count
\[
L_u\ll n^2/u,
\qquad
u=U/G,
\]
used in the uniform all-prime interpolation: at one genuine exact level the
same physical record cannot be copied into \(G\) different score-plane
budgets.

For two endpoint dyadics \(G,G'\), with true plane populations
\[
U_C\asymp U,\qquad V_D\asymp V,
\]
the same-shift positive pair budget is
\[
\boxed{
\sum_C U_C\,V_{C+\tau}
\le
n^{2+o(1)}\min(U,V)
}
\tag{3}
\]
for every exact alternate score shift \(\tau\).

Combining (1)--(3) with the existing point--curve bound and the audited
Macourt--Petridis--Shkredov--Shparlinski \(84/13\) bound gives the following
dyadic four-state estimate.

After swapping the two endpoint types if needed, assume
\[
U\ge V.
\]
Then the genuine fixed-\(t\), nonzero-\((\tau,c)\) four-state energy on this
dyadic block obeys
\[
\boxed{
\mathcal E_{t;G,G';U,V}
\ll
n^{-2+o(1)}
\min\left\{
\frac{1+V/\sqrt U}{(GG')^2},
\frac{n^{84/13}}{(GG')^2U^2V}
\right\}.
}
\tag{4}
\]

No new Fourier projector, alternate denominator, or independent plane
assumption enters (4).

Consequently, if for some fixed \(\sigma>0\)
\[
\mathcal E_{t;G,G';U,V}
\ge
n^{-2+\sigma-o(1)},
\tag{5}
\]
then necessarily
\[
\boxed{
GG'\le n^{6/13-\sigma/2+o(1)},
}
\tag{6}
\]
and both true state planes are broad:
\[
\boxed{
U,V
\ge
n^{2\sigma-o(1)}(GG')^4.
}
\tag{7}
\]

Moreover
\[
\boxed{
U
\le
n^{168/65-4\sigma/5+o(1)}
(GG')^{-8/5}.
}
\tag{8}
\]

At the maximal \(12/13\) gap left by the current uniform four-state theorem,
(6)--(8) collapse to the sharp structural scale
\[
\boxed{
GG'=n^{o(1)},\qquad
U,V=n^{24/13+o(1)}.
}
\tag{9}
\]
Hence each endpoint uses at most
\[
\boxed{
L_U,L_V\le n^{2/13+o(1)}
}
\tag{10}
\]
broad actual score planes.

So a worst four-state residual cannot be a diffuse cloud over many ordinary
rows and many moderate score planes.  It must be a thin-original-row,
few-broad-plane object.

---

## 1. Proof of the fixed-level same-record budget

An exact-\(t\) record is an ordered pair of physical chords
\[
q=(c,c')
\]
with
\[
\omega(c)-\omega(c')=t,
\qquad
\omega(x,y)=P(x)-P(y).
\tag{11}
\]

Choose the first ordered chord \(c\).  There are at most
\[
n^2
\]
choices.

Then the exact score of \(c'\) is prescribed:
\[
\omega(c')=\omega(c)-t.
\tag{12}
\]

For a fixed nonzero cubic difference value of polynomial height, the binary
cubic divisor theorem gives only
\[
M^{o(1)}
\]
physical ordered chords \(c'\).  If the prescribed score is zero, injectivity
on the retained monotone/root core or the already-paid repeated-root branch
handles it separately; it does not enlarge the generic count.

Therefore the total number of actual fixed-\(t\) records is
\[
\boxed{
\#\mathcal R(t)\le n^{2+o(1)}.
}
\tag{13}
\]

Every physical record has one deterministic alternate pair-score plane \(C\).
The row-denominator dyadic \(G\) only deletes records.  Hence (1) follows.

This is a **same-record** inequality: different \(C\)-planes partition one
fixed-\(t\) physical record set; they are not independent copies.

---

## 2. Fixed-shift pair budget

Let
\[
\mathcal C_U=\{C:U_C\asymp U\},
\qquad
\mathcal C_V=\{D:V_D\asymp V\}.
\]

For one exact shift
\[
\tau=D-C,
\]
each \(C\) determines at most one \(D=C+\tau\).  Therefore
\[
\#\{(C,D)\in\mathcal C_U\times\mathcal C_V:D-C=\tau\}
\le
\min(L_U,L_V).
\tag{14}
\]

Using (2),
\[
\min(L_U,L_V)
\le
\frac{n^{2+o(1)}}{\max(U,V)}.
\tag{15}
\]

Multiplying by the state populations gives
\[
\sum_C U_CV_{C+\tau}
\ll
UV\frac{n^{2+o(1)}}{\max(U,V)}
=
n^{2+o(1)}\min(U,V),
\]
which is (3).

This precisely distinguishes

- two state pairs sharing one shift \(\tau\), from
- two independently chosen fixed score planes.

The shift relation does not permit a second copy of the full plane support.

---

## 3. Recompute the point--curve contribution

For one fixed pair of score planes \(C,D\), the audited true-state
point--curve argument gives the unweighted product-label collision count
\[
\ll
n^{o(1)}UV(U+\sqrt U\,V).
\tag{16}
\]

The four physical state weights cost
\[
n^{-8+o(1)}(GG')^{-2}.
\tag{17}
\]

When the squared norm is summed over all \(\tau,c\), Cauchy in the score-plane
pairs contributes
\[
\min(L_U,L_V)L_UL_V.
\tag{18}
\]

Assume \(U\ge V\).  By (2),
\[
\min(L_U,L_V)L_UL_V
\le
\frac{n^{6+o(1)}}{U^2V}.
\tag{19}
\]

Insert (16)--(19):
\[
\mathcal E_{\rm inc}
\ll
n^{-2+o(1)}
\frac{1+V/\sqrt U}{(GG')^2}.
\tag{20}
\]

---

## 4. Recompute the MPSS contribution

For the same fixed score-plane pair, the positive Cartesian majorant and
MPSS Theorem 4.3 give
\[
n^{84/13+o(1)}
\tag{21}
\]
unweighted collisions after the standard \(\sqrt p\) partition.

Using the same genuine fixed-\(t\) plane aggregation (19),
\[
\boxed{
\mathcal E_{\rm MPSS}
\ll
n^{-2+o(1)}
\frac{n^{84/13}}
{(GG')^2U^2V}.
}
\tag{22}
\]

Taking the better of (20) and (22) proves (4).

---

## 5. Quantitative inverse

Suppose (5) holds.

Both brackets in (4) must be at least
\[
n^{\sigma-o(1)}.
\]

Since \(GG'\ge1\) and \(\sigma>0\), the constant \(1\) in the first bracket
is negligible.  Thus
\[
\boxed{
\frac{V}{\sqrt U}
\ge
n^{\sigma-o(1)}(GG')^2.
}
\tag{23}
\]

Because \(V\le U\),
\[
\sqrt U
\ge
n^{\sigma-o(1)}(GG')^2,
\]
hence
\[
U\ge n^{2\sigma-o(1)}(GG')^4.
\tag{24}
\]
Equation (23) then gives the same lower bound for \(V\).

The MPSS bracket gives
\[
U^2V
\le
n^{84/13-\sigma+o(1)}(GG')^{-2}.
\tag{25}
\]

Insert (23) into (25):
\[
U^{5/2}
\le
n^{84/13-2\sigma+o(1)}
(GG')^{-4},
\]
which is (8).

Combining (24) and (8),
\[
(GG')^{28/5}
\le
n^{168/65-14\sigma/5+o(1)}.
\]
Therefore
\[
GG'
\le
n^{6/13-\sigma/2+o(1)},
\]
proving (6).

---

## 6. Extremal 12/13 specialization

Take
\[
\sigma=12/13-o(1).
\]

Equation (6) gives
\[
GG'=n^{o(1)}.
\]

Then (24) gives
\[
U,V\ge n^{24/13-o(1)},
\]
while (8) gives
\[
U\le n^{24/13+o(1)}.
\]
By symmetry the same holds for \(V\), proving (9).

Finally (2) gives
\[
L_U,L_V
\le
n^{2-24/13+o(1)}
=
n^{2/13+o(1)},
\]
which is (10).

This identifies the actual extremal geometry behind the \(12/13\) exponent:
thin original rows and only a small family of very broad true-state planes.

---

## 7. What this rules out

A fixed-level residual at the maximal known exponent cannot be supported by

- medium or large original row products \(GG'\);
- polynomially many moderate \(U_C/G\) planes;
- independent reuse of the same physical record across many \(C\)-planes;
- a diffuse fixed-shift cloud with no broad plane.

The remaining family is genuinely concentrated.

This also explains why replacing the original denominator \(N_g\) by the
alternate score occupancy \(d_C\) is unsafe: the hard regime has tiny \(G\)
and huge actual plane populations.

---

## 8. Exact successor

The remaining C02 question is now sharply positive and finite-dimensional.

On one exact nonzero level \(t\), take two thin original-row bins with
\[
GG'=n^{o(1)}
\]
and at most
\[
n^{2/13+o(1)}
\]
alternate score planes on each side, each carrying
\[
n^{24/13+o(1)}
\]
actual states.

The next theorem should decide between:

1. **many-plane branch:** prove that many distinct broad \(C\)-planes cannot
   simultaneously realize the same required exact record-level and
   nonzero product-difference spectrum without paying a new incidence
   saving; or
2. **few/two-plane concentration:** isolate one or two score-plane pairs
   carrying a power fraction of the physical four-state energy and attack
   them with their actual endpoint sets and exact-\(t\) constraints.

A valid next step must preserve the original \(1/N_g\) weights and the
simultaneous exact level.  No alternate reweighting and no forgotten-code
Jacobian divisor is needed.

No global STATUS.md or HANDOFF.md edit is made.
