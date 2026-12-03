# C04 checkpoint 13 — A04 switch sends Cartesian wedges to synchronized rooted B09 books

**Status.** PROVED exact role-switch dictionary and fixed-crossed-level fibre.  
Checkpoint 12 produced row-normalized Cartesian wedges in the graph of same-\(t\) records. This checkpoint identifies the correct physical carrier after the A04 covariance switch.

The result is **not** an A05 same-prime fixed-level path: the crossed levels are generically p-units. The correct carrier is a pair of synchronized fixed-chord B09 books at the original conic modulus \(p\).

## 1. Same-\(t\) record notation

Fix one good first prime \(p\) and one nonzero exact level

\[
t=pK.
\]

Write a center four-root record as two oriented physical chords

\[
r=(c,c'),
\]

with

\[
\omega(c)-\omega(c')=t,
\qquad
\omega(a,b):=P(a)-P(b).
\tag{1}
\]

Let its original score row be

\[
\omega(c)\equiv \omega(c')\equiv g\pmod p.
\]

For one endpoint-disjoint outer record

\[
s=(d,d')
\]

in row \(h\ne g\),

\[
\omega(d)-\omega(d')=t,
\qquad
\omega(d)\equiv\omega(d')\equiv h\pmod p.
\tag{2}
\]

The atom \((r,s)\) carries its genuine original weight

\[
\frac1{N_gN_h}.
\tag{3}
\]

## 2. Covariance switch with the center orientation retained

Instead of orienting the second crossed transition backwards, orient both crossed records from the center chord toward the outer chord:

\[
X_s^+=(c,d),
\qquad
X_s^-=(c',d').
\tag{4}
\]

Their exact signed levels are

\[
m_s^+
=
\omega(c)-\omega(d),
\]

and

\[
m_s^-
=
\omega(c')-\omega(d').
\]

Using (1)--(2),

\[
\boxed{
m_s^-=m_s^+=:m_s.
}
\tag{5}
\]

Thus one original covariance atom becomes two endpoint-disjoint physical crossed records at the **same exact crossed level** \(m_s\), sharing no physical root because the original eight-root atom was endpoint-disjoint.

Modulo the original first prime,

\[
\boxed{
m_s\equiv g-h\pmod p.
}
\tag{6}
\]

Since \(g\ne h\),

\[
\boxed{
p\nmid m_s.
}
\tag{7}
\]

This explains the exact routing:

- \(p\) is **not** an A01 prime divisor of the crossed level;
- \(p\) is the genuine B09 conic modulus on the nonzero crossed-residue branch.

This is the same obstruction/resolution recorded in B09 checkpoint 11.

## 3. One Cartesian wedge becomes two synchronized fixed-chord books

Take a checkpoint-12 wedge

\[
(s,r,u),
\]

where

\[
s=(d,d'),
\qquad
u=(e,e'),
\]

and both outer records are endpoint-disjoint from the common center \(r=(c,c')\).

Apply (4) to both atom edges. On the \(+\) side we obtain

\[
(c,d),
\qquad
(c,e),
\]

which share the whole fixed physical chord \(c\).

On the \(-\) side we obtain

\[
(c',d'),
\qquad
(c',e'),
\]

which share the whole fixed physical chord \(c'\).

The two layers are synchronized:

\[
\boxed{
\omega(c)-\omega(d)
=
\omega(c')-\omega(d')
=
m_s,
}
\tag{8}
\]

\[
\boxed{
\omega(c)-\omega(e)
=
\omega(c')-\omega(e')
=
m_u.
}
\tag{9}
\]

So every weighted Cartesian wedge is exactly a pair of synchronized rooted books

\[
\boxed{
\mathcal B^+(c)
\quad\text{and}\quad
\mathcal B^-(c')
}
\tag{10}
\]

indexed by the same outer records and the same crossed exact levels.

The original C02 atom labels

\[
\lambda(r,s),
\qquad
\lambda(r,u)
\]

remain labels on the leaves. In particular checkpoint 12's cross-code condition

\[
\lambda(r,s)\ne\lambda(r,u)
\tag{11}
\]

is preserved by the switch.

## 4. The switch is physically bijective once the center is fixed

Fix \(r=(c,c')\).

From the switched pair

\[
\bigl((c,d),(c',d')\bigr)
\]

we recover the unique outer record

\[
s=(d,d').
\]

Conversely every endpoint-disjoint outer record produces exactly that switched pair.

Therefore the map

\[
s
\longleftrightarrow
(X_s^+,X_s^-)
\tag{12}
\]

has multiplicity one after the finite orientation convention is fixed.

Hence the checkpoint-12 wedge weight

\[
\frac1{N_g^2N_hN_k}
\]

is transported **exactly**. No crossed-row population replaces \(N_g,N_h,N_k\).

## 5. Fixed center and fixed crossed level have subpower leaf fibre

Fix the center \(r=(c,c')\) and one exact integer \(m\ne0\).

Equation

\[
m=\omega(c)-\omega(d)
\]

prescribes the exact binary cubic chord score

\[
\omega(d)=\omega(c)-m.
\tag{13}
\]

The uniform binary cubic difference theorem gives only

\[
M^{o(1)}
\]

ordered physical chords \(d\).

For each such \(d\), the original outer record still lies at the fixed native level \(t\):

\[
\omega(d)-\omega(d')=t,
\]

so

\[
\omega(d')=\omega(d)-t
\tag{14}
\]

is prescribed. The same binary difference theorem gives only

\[
M^{o(1)}
\]

choices for \(d'\).

Therefore

\[
\boxed{
\#\{s:
r\text{ fixed},\ m_s=m\}
\le M^{o(1)}.
}
\tag{15}
\]

Endpoint-disjointness, row colors, C02 codes and B09 generic restrictions only decrease this fibre.

## 6. Weighted consequence: a heavy rooted book is crossed-level rich

For fixed center \(r\in\mathcal R_g(t)\), recall the original reciprocal-row leaf load

\[
L(r)
=
\sum_{s\cap r=\varnothing}\frac1{N_{h(s)}}.
\]

Resolve it by crossed exact level:

\[
L_m(r)
=
\sum_{\substack{s\cap r=\varnothing\\m_s=m}}
\frac1{N_{h(s)}}.
\tag{16}
\]

Since every \(N_h\ge1\), (15) gives

\[
\boxed{
L_m(r)\le M^{o(1)}.
}
\tag{17}
\]

Hence

\[
\boxed{
\#\{m:L_m(r)>0\}
\ge
L(r)\,M^{-o(1)}.
}
\tag{18}
\]

The same statement holds for the crossed residue

\[
\delta=m\bmod p=g-h
\]

up to the number of exact integer lifts of one residue. At the high first-prime scale \(p=M^{1-o(1)}\), a polynomial-height \(m\) has only \(M^{o(1)}\) lifts per residue, so

\[
\boxed{
\#\{\delta\ne0:\delta\text{ occurs at }r\}
\ge
L(r)\,M^{-o(1)}.
}
\tag{19}
\]

Thus the Cartesian amplification cannot collapse back into one B09 crossed-level or one crossed-residue slice.

## 7. Why this is not the A05 fixed-\((p,t)\) path yet

The crossed records in (4) have

\[
p\nmid m_s.
\]

Therefore one must **not** feed them into a theorem whose hypothesis is that the same prime \(p\) divides the native exact level.

The legitimate next tools are:

- B09's paired opposite-residue / conic-phase decomposition at modulus \(p\);
- the support-refined B09 contraction;
- the alternate A01 pairing, which recovers the original \(p\mid t\) on the same eight roots.

Trying to call \(p\) the first-prime color of \((c,d)\) is exactly the false transport that B09 checkpoint 11 corrected.

## 8. Relation to the alternate A01 pairing

For the same atom \((r,s)\), the other perfect matching of the eight roots produces two genuine A01 edges at exact levels

\[
+t,\qquad -t,
\]

so the original prime \(p\) is recovered there.

Thus one physical atom has two simultaneous descriptions:

1. **A04/B09 switch:** synchronized crossed records at level \(m_s\), with \(p\nmid m_s\);
2. **alternate A01 pairing:** opposite exact levels \(\pm t\), with \(p\mid t\).

Checkpoint 13 says that the **same weighted Cartesian book** can keep both descriptions as labels before any positive collapse.

## 9. Highest-value successor

Checkpoint 12 forces large cross-code Cartesian wedge mass; checkpoint 13 shows that this is large synchronized fixed-chord B09 book mass, broad in crossed exact level/residue.

The next theorem should stay in the already-proved B09–A01 joint operator:

> refine the synchronized book simultaneously by
> \[
> (\delta,\text{B09 phase code},\lambda_{\rm C02})
> \]
> before the B09 norm, and prove that the support-refined partial-monomial contraction plus the alternate A01 one-anchor square sum absorbs the within-center book mass; any remaining fixed-power term must then couple **different center records**, where C02's broad \(J,\tau\) and B03/B04 path machinery become genuinely multi-center.

No row population is to be replaced by a crossed-row size.
