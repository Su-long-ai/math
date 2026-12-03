# C02 checkpoint — exact-level state planes are dominated by the true pair-score occupancy

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED fixed-level same-record domination and target-scale closure on every typical critical prime. Scalar eighth remains OPEN because the global proof order must justify the fixed-\(t\) projection before this theorem is inserted.

This checkpoint strengthens
\`c02-fixed-level-true-state-plane-concentration.md\`.

For one good first prime \(p\), let
\[
d_C
=
\#\{(u,v)\in A^2:P(u)+P(v)\equiv C\pmod p\}
\]
be the genuine alternate pair-score population.

Fix one exact nonzero first-prime level
\[
t\ne0,\qquad p\mid t,
\]
and one original row-denominator dyadic \(N_g\asymp G\).

Let
\[
U_C(t;G)
\]
be the number of actual retained four-root records at this exact level,
in this original row block, whose A01 alternate pair-score residue is \(C\).

Then uniformly in \(C,t,G\),
\[
\boxed{
U_C(t;G)\ll M^{o(1)}d_C.
}
\tag{1}
\]

The estimate uses the **original physical records and original row
restriction**.  No replacement of \(1/N_g\) by \(1/d_C\) is made.

Consequently
\[
\boxed{
\sum_C U_C(t;G)^2
\ll
M^{o(1)}V_p,
\qquad
V_p:=\sum_Cd_C^2.
}
\tag{2}
\]

For a typical critical prime, where the audited genuine pair-score budget is
\[
V_p\le n^{2+o(1)},
\]
one therefore has
\[
\boxed{
\sum_C U_C(t;G)^2\le n^{2+o(1)}
}
\tag{3}
\]
at every exact nonzero level \(t\), simultaneously for every original row
dyadic.

This completely changes the fixed-\(t\) broad-plane residual.

Using the existing true-state point--curve collision bound, the entire
nonzero product-difference four-state energy on two original row dyadics
\(G,G'\) satisfies
\[
\boxed{
\mathcal E_t(G,G')
\ll
n^{-8+o(1)}
\frac{V_p^3}{(GG')^2}.
}
\tag{4}
\]

Hence every prime satisfying
\[
V_p\le n^{2+o(1)}(GG')^{2/3}
\tag{5}
\]
is already at the required physical scale
\[
\boxed{
\mathcal E_t(G,G')
\ll n^{-2+o(1)}.
}
\tag{6}
\]

In particular **every typical critical prime is closed at one genuine exact
level**, with room on nontrivial original row products.

No MPSS \(84/13\) exponent is needed after the exact-level domination (1).

---

## 1. Exact pair-score fibres

For an exact integer pair-score \(S\), define
\[
r(S)
=
\#\{(u,v)\in A^2:P(u)+P(v)=S\}.
\tag{7}
\]

Use the standard affine depression
\[
X=3au+b,
\qquad
27a^2P(u)=X^3+\kappa X+\mu.
\]

For a pair \(u,v\), put
\[
X=3au+b,\qquad Y=3av+b.
\]
The equation
\[
P(u)+P(v)=S
\]
becomes
\[
X^3+\kappa X+Y^3+\kappa Y
=
\Lambda(S),
\qquad
\Lambda(S):=27a^2S-2\mu.
\tag{8}
\]

Let
\[
s=X+Y,\qquad q=XY.
\]
Then
\[
\boxed{
\Lambda(S)
=
s(s^2-3q+\kappa).
}
\tag{9}
\]

If
\[
\Lambda(S)\ne0,
\]
then \(s\) is a nonzero integer divisor of the polynomial-height integer
\(\Lambda(S)\).  For each divisor \(s\),
\[
q=\frac{s^2+\kappa-\Lambda(S)/s}{3}
\]
is fixed, and \(X,Y\) are the two roots of
\[
Z^2-sZ+q=0.
\]
Therefore
\[
\boxed{
\Lambda(S)\ne0
\Longrightarrow
r(S)\le M^{o(1)}.
}
\tag{10}
\]

There is at most one exceptional exact score
\[
S_0
\]
with
\[
\Lambda(S_0)=0.
\]
For it we only need the trivial bound
\[
r(S_0)\le n^{1+o(1)}.
\tag{11}
\]

The exceptional value need not actually occur as an integer physical
pair-score.

---

## 2. One exact-level state is a pair-score translation

For one physical record
\[
q=(x,y,z,w)
\]
use the A01 alternate ordered pairs
\[
U=(x,w),
\qquad
V=(y,z).
\]

Their exact integer pair-scores satisfy
\[
\boxed{
T(U)-T(V)
=
P(x)+P(w)-P(y)-P(z)
=
t(q).
}
\tag{12}
\]

At the first prime,
\[
p\mid t(q),
\]
so
\[
T(U)\equiv T(V)\equiv C\pmod p.
\]

Therefore before any row or endpoint restriction,
\[
\boxed{
U_C(t)
\le
\sum_{\substack{S\equiv C\pmod p}}
r(S)\,r(S-t).
}
\tag{13}
\]

The original row dyadic \(G\) and every live mask only delete terms, so
(13) also majorizes \(U_C(t;G)\).

---

## 3. The exceptional exact sum costs no extra factor

Let
\[
D=M^{o(1)}
\]
bound all nonexceptional fibres in (10).

For terms of (13) with
\[
S-t\ne S_0,
\]
\[
r(S-t)\le D,
\]
hence their total is at most
\[
D\sum_{S\equiv C}r(S)
=
Dd_C.
\tag{14}
\]

There is at most one remaining term,
\[
S=S_0+t.
\]

Because
\[
t\ne0,
\]
this source score is nonexceptional:
\[
r(S_0+t)\le D.
\]
If the term belongs to the \(C\)-plane, then
\[
S_0+t\equiv C\pmod p.
\]
Since
\[
p\mid t,
\]
also
\[
S_0\equiv C\pmod p.
\]
Therefore the exceptional target fibre itself is part of \(d_C\):
\[
r(S_0)\le d_C.
\]
Thus
\[
r(S_0+t)r(S_0)
\le
Dd_C.
\tag{15}
\]

Combining (14)--(15),
\[
U_C(t;G)
\le
2Dd_C,
\]
which proves (1).

The same argument automatically covers the case where the source, rather
than the target, is the exceptional exact sum.

This is why the unique zero-sum/rank-one exact fibre does **not** create a
new \(n\)-loss at nonzero exact level.

---

## 4. True-state \(L^2\) plane budget

Square (1) and sum \(C\):
\[
\sum_CU_C(t;G)^2
\le
M^{o(1)}
\sum_Cd_C^2.
\]
This is (2).

Thus the actual fixed-level state planes inherit the genuine pair-score
second moment **without changing the state weights**.

This is not the false alternate normalization
\[
1/N_g\rightsquigarrow1/d_C.
\]

It is only a positive support bound on how many original states can inhabit
one plane.

---

## 5. Dyadic plane count

Suppose
\[
U_C(t;G)\asymp U
\]
on a dyadic family \(\mathcal C_U\).

By (2),
\[
\boxed{
L_U:=|\mathcal C_U|
\ll
M^{o(1)}
\frac{V_p}{U^2}.
}
\tag{16}
\]

For the second endpoint row block \(G'\), if
\[
V_D(t;G')\asymp V,
\]
then similarly
\[
\boxed{
L_V
\ll
M^{o(1)}
\frac{V_p}{V^2}.
}
\tag{17}
\]

Assume \(U\ge V\).

For one exact alternate score shift
\[
\tau=D-C,
\]
one \(C\) determines at most one \(D\), so the number of contributing
score-plane pairs is at most
\[
\min(L_U,L_V)
\ll
M^{o(1)}\frac{V_p}{U^2}.
\tag{18}
\]

The total number of plane pairs is
\[
L_UL_V.
\]

Therefore the exact Cauchy price in the squared nonzero
\((\tau,c)\)-energy is at most
\[
\boxed{
\min(L_U,L_V)L_UL_V
\ll
M^{o(1)}
\frac{V_p^3}{U^4V^2}.
}
\tag{19}
\]

---

## 6. Insert the existing point--curve collision bound

For one fixed pair of actual state planes \(C,D\), the audited positive
point--curve estimate is
\[
\boxed{
\sum_{c\ne0}I_{C,D}(c)^2
\ll
M^{o(1)}
UV(U+\sqrt U\,V).
}
\tag{20}
\]

The four genuine state weights on original row dyadics \(G,G'\) cost
\[
n^{-8+o(1)}(GG')^{-2}.
\tag{21}
\]

Multiply (19)--(21):
\[
\begin{aligned}
\mathcal E_{t;G,G';U,V}
&\ll
n^{-8+o(1)}
\frac{V_p^3}{(GG')^2}
\frac{
UV(U+\sqrt U\,V)
}{
U^4V^2
}\\
&=
n^{-8+o(1)}
\frac{V_p^3}{(GG')^2}
\left(
\frac1{U^2V}
+
\frac1{U^{5/2}}
\right).
\end{aligned}
\tag{22}
\]

Since
\[
U,V\ge1,
\]
\[
\boxed{
\mathcal E_{t;G,G';U,V}
\ll
n^{-8+o(1)}
\frac{V_p^3}{(GG')^2}.
}
\tag{23}
\]

Dyadic summation costs only \(n^{o(1)}\), proving (4).

---

## 7. Typical-prime closure

For the typical critical primes already audited in
\`support-four-state-products-of-differences.md\`,
\[
V_p\le n^{2+o(1)}.
\]

Equation (4) gives
\[
\mathcal E_t(G,G')
\ll
n^{-8+o(1)}
\frac{n^6}{(GG')^2}
=
\boxed{
\frac{n^{-2+o(1)}}{(GG')^2}.
}
\tag{24}
\]

Thus the whole nonzero four-state block is at target scale for every
original row pair.

More generally, (4) reaches target whenever
\[
V_p^3
\le
n^{6+o(1)}(GG')^2,
\]
equivalently (5).

---

## 8. Meaning for the owner-routed residual

The broad-plane residual from the all-carry interpolation was real because a
single residue score plane could be populated by many states across many
different exact levels.

At one simultaneous genuine exact level, that freedom disappears:
\[
\boxed{
U_C(t)\ll M^{o(1)}d_C.
}
\]

So on typical critical primes the feared
\[
U_C\asymp n^{24/13}
\]
planes cannot occur at all; the true fixed-level state distribution inherits
the already-small pair-score \(L^2\) budget and closes by the elementary
point--curve estimate.

The remaining C02 concentration problem is therefore restricted to:

1. nontypical primes with
   \[
   V_p\gg n^{2+o(1)};
   \]
2. or a global scalar proof order in which the four-state square is formed
   **before** an exact-\(t\) projection, so that states from different exact
   levels coherently mix.

Case 2 belongs to the current C03 normalization audit.  C02 should not
silently assume it away.

---

## 9. Successor

Stay on the genuine fixed-level branch and attack only the nontypical-prime
concentration.

Equation (4) shows that any fixed-level failure of target scale must satisfy
\[
\boxed{
V_p
\gg
n^2(GG')^{2/3}
}
\tag{25}
\]
up to the required power slack.

Since
\[
\sum_Cd_C=n^2,
\qquad
d_C\le nM^{o(1)},
\]
a large \(V_p\) forces concentration of the actual ordered pair-score
population on a small family of broad score planes.

The next positive inverse should quantify that concentration and then test
whether the **same broad planes** can simultaneously carry the exact-\(t\)
state translations on both endpoint row blocks.

No forgotten-code Jacobian or alternate state reweighting is needed.

No global STATUS.md or HANDOFF.md edit is made.
