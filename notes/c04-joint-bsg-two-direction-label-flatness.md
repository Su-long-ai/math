# C04 checkpoint 102 — joint BSG yields near-linearly many exact two-direction lift parallelograms with zero physical label curvature

**Issue:** #25  
**Branch:** \`research/c04-codegree-transfer\`  
**Status:** PROVED simultaneous no-wrap CRT-lift and physical-label parallelogram extraction. Scalar eighth remains OPEN at cubic classification of the fixed two-direction flat family.

C01's joint BSG carrier gives one physical record set
\[
X,\qquad |X|=K^{1-o(1)},
\]
for one fixed center \(e\), such that
\[
\Xi_e(s)
=
\bigl(
S(s),\ell_e(s)
\bigr)
\in
\mathbf Z\times G_q
\]
has
\[
|\Xi_e(X)^{-1}\Xi_e(X)|
=
K^{1+o(1)}.
\tag{1}
\]

Write every exact score canonically as
\[
S(s)=\rho(s)+Q L(s),
\qquad
Q=pq,
\qquad
0\le\rho<Q.
\]

Define the lifted joint code
\[
\boxed{
\widetilde\Xi_e(s)
=
\bigl(
\rho(s),L(s),\ell_e(s)
\bigr)
\in
\mathbf Z^2\times G_q.
}
\tag{2}
\]

A fixed exact score difference
\[
U=S'-S
\]
has at most two canonical vector differences
\[
d=(\Delta\rho,\Delta L).
\]

Therefore the map
\[
(\Delta\rho,\Delta L,b)
\longmapsto
(\Delta\rho+Q\Delta L,b)
\tag{3}
\]
has fibres of size at most two on
\[
\widetilde\Xi_e(X)^{-1}\widetilde\Xi_e(X).
\]

Hence
\[
\boxed{
|
\widetilde\Xi_e(X)^{-1}
\widetilde\Xi_e(X)
|
=
K^{1+o(1)}.
}
\tag{4}
\]

Cauchy now gives
\[
\boxed{
K^{3-o(1)}
}
\tag{5}
\]
ordered quadruples
\[
(s_0,s_1,s_2,s_3)\in X^4
\]
satisfying simultaneously
\[
\boxed{
(\rho_1-\rho_0,L_1-L_0)
=
(\rho_3-\rho_2,L_3-L_2)
}
\tag{6}
\]
and
\[
\boxed{
\ell_e(s_1)\ell_e(s_0)^{-1}
=
\ell_e(s_3)\ell_e(s_2)^{-1}.
}
\tag{7}
\]

Thus the same exact canonical lift direction has the same genuine physical one-port derivative on two translated edges.

Equivalently, writing
\[
d=s_1-s_0
\]
in canonical lift coordinates and
\[
t=s_2-s_0,
\]
the four lift states are
\[
x,\quad x+d,\quad x+t,\quad x+t+d
\tag{8}
\]
and the physical label satisfies the exact discrete flatness identity
\[
\boxed{
\partial_d\ell_e(x+t)
=
\partial_d\ell_e(x).
}
\tag{9}
\]

Moreover one can fix **both** nonzero directions
\[
d,\ t
\]
and retain
\[
\boxed{
K^{1-o(1)}
}
\tag{10}
\]
physical bases \(x\) satisfying (8)--(9).

So the flat joint-BSG branch contains a near-linear family of genuine same-center, two-direction, second-discrete-derivative zeros.

No modular-to-exact promotion and no new spectral coordinate is used.

---

## 1. Difference-set lift is at most two-to-one

For one ordered record pair
\[
(s,s'),
\]
put
\[
\delta=\rho(s')-\rho(s),
\qquad
m=L(s')-L(s).
\]

Then
\[
-(Q-1)\le\delta\le Q-1
\]
and
\[
S(s')-S(s)=\delta+Qm.
\tag{11}
\]

For one fixed integer \(U\), there are at most two integers
\[
\delta\in[-Q+1,Q-1]
\]
with
\[
\delta\equiv U\pmod Q.
\]

Once \(\delta\) is fixed,
\[
m=(U-\delta)/Q
\]
is fixed.

Therefore each joint difference
\[
(U,b)
\]
of \(\Xi_e\) lifts to at most two joint differences
\[
(\delta,m,b)
\]
of \(\widetilde\Xi_e\).

Equation (4) follows from (1).

---

## 2. Simultaneous lift/label additive energy

Put
\[
A=\widetilde\Xi_e(X).
\]

The vertex map is injective because the score coordinate is injective on the synchronized strip.

Thus
\[
|A|=K^{1-o(1)}.
\]

The difference energy is
\[
E(A)
=
\#\{
a_1-a_0=a_3-a_2:
a_i\in A
\}.
\]

By Cauchy,
\[
E(A)
\ge
\frac{|A|^4}{|A-A|}
=
\boxed{
K^{3-o(1)}.
}
\tag{12}
\]

Writing the equality coordinatewise gives (6)--(7).

This is stronger than:
- exact-score additive energy alone;
- label energy alone;
- a later intersection of independently chosen BSG subsets.

The no-wrap lift and physical label equality occur on the same four physical records.

---

## 3. Degenerate quadruples are negligible

If
\[
s_0=s_1,
\]
then the lift direction \(d=0\).

There are at most
\[
|X|^2=K^{2+o(1)}
\]
quadruples with this degeneracy.

Likewise:
- \(s_0=s_2\) gives \(t=0\);
- any prescribed equality among two of the four record positions costs at most \(K^{2+o(1)}\).

There are only finitely many equality patterns.

Since (12) is
\[
K^{3-o(1)},
\]
after deleting all record-equality degeneracies one still has
\[
\boxed{
K^{3-o(1)}
}
\tag{13}
\]
four-distinct-record parallelograms.

Because the synchronized strip is globally root-private, these are genuine disjoint-root four-record configurations.

---

## 4. Fix two lift directions

Let
\[
\Gamma_X
=
\{
(\rho(s),L(s)):s\in X
\}
\subset\mathbf Z^2.
\]

Equation (4) implies
\[
|\Gamma_X-\Gamma_X|
\le
K^{1+o(1)}.
\tag{14}
\]

For one quadruple from (13), define
\[
d=
(\rho_1-\rho_0,L_1-L_0),
\]
\[
t=
(\rho_2-\rho_0,L_2-L_0).
\tag{15}
\]

Both belong to
\[
\Gamma_X-\Gamma_X.
\]

Therefore there are at most
\[
K^{2+o(1)}
\]
ordered direction pairs
\[
(d,t).
\]

The \(K^{3-o(1)}\) nondegenerate parallelograms from (13) are distributed among these direction pairs.

Hence one fixed pair
\[
\boxed{(d_*,t_*)}
\]
supports at least
\[
\boxed{
K^{1-o(1)}
}
\tag{16}
\]
physical bases.

By the nondegenerate trim,
\[
d_*\ne0,\qquad t_*\ne0.
\]

After deleting another \(K^{2+o(1)}\) family if necessary, one may also require
\[
d_*\ne\pm t_*
\]
unless the entire exponent-relevant energy lies on this rank-one directional degeneracy.

Thus the terminal branch splits cleanly into:

1. a genuinely two-direction family; or
2. an exact rank-one lift-direction carrier.

Either is much narrower than a single heavy derivative.

---

## 5. Exact score pattern

Write
\[
d_*=(\delta_d,m_d),
\qquad
t_*=(\delta_t,m_t).
\]

Their literal exact score translations are
\[
U_d=\delta_d+Qm_d,
\qquad
U_t=\delta_t+Qm_t.
\tag{17}
\]

For every retained base state \(x\), the four exact scores are
\[
\boxed{
S,\quad
S+U_d,\quad
S+U_t,\quad
S+U_d+U_t.
}
\tag{18}
\]

Because the lift equality is exact in \(\mathbf Z^2\), there is no CRT wrap ambiguity.

The physical label identity is
\[
\boxed{
\ell_e(S+U_d)\ell_e(S)^{-1}
=
\ell_e(S+U_d+U_t)\ell_e(S+U_t)^{-1},
}
\tag{19}
\]
where the notation means evaluation on the actual four physical records, not a score-only function.

Equation (19) is an exact zero second discrete derivative of the genuine physical one-port label along the fixed lift parallelogram.

---

## 6. Root-private packing at fixed directions

For fixed
\[
(d_*,t_*),
\]
one physical strip record can occur in at most four positions of a parallelogram:
\[
x,\quad x+d_*,\quad x+t_*,\quad x+d_*+t_*.
\]

Therefore a greedy selection from the \(K^{1-o(1)}\) retained bases gives
\[
\boxed{
K^{1-o(1)}
}
\tag{20}
\]
pairwise record-disjoint parallelograms after an absolute-factor loss.

Since records in the synchronized strip are mutually root-private, this yields a power-rich family of genuinely root-disjoint 16-root configurations sharing the same two exact lift directions and the same one-port zero-curvature identity.

This is a legitimate input to characteristic-zero/resultant elimination.

---

## 7. Why this is stronger than CP92

CP92 synchronized two independently extracted port autocorrelations by one base translation and obtained a four-record two-port identity.

Checkpoint 102 instead starts from one **single joint score-label BSG carrier** and obtains:

- exact no-wrap lift parallelograms;
- label parallelograms on the same records;
- \(K^{3-o(1)}\) total configurations;
- one fixed two-direction pattern with \(K^{1-o(1)}\) bases.

No separate left/right alignment is required.

The tradeoff is that checkpoint 102 is one-port; it attacks the actual cubic dependence of a single physical label under two exact lift directions.

---

## 8. Exact successor

Work with the fixed
\[
e,\quad d_*,\quad t_*.
\]

The next algebraic/arithmetic target is the second discrete derivative
\[
\boxed{
\Delta_{t_*}\Delta_{d_*}\ell_e=1
}
\tag{21}
\]
on the exact four-score pattern (18).

Three possible closures:

1. **nonzero curvature:** show the cleared second-difference numerator is not identically zero on any live physical component; then a near-linear root-private family produces a terminal exact carrier;
2. **identity classification:** every component on which (21) is identically true is reflection/backtrack/isogeny/rank-one and already paid;
3. **rank-one lift branch:** if all exponent-relevant direction pairs satisfy \(d=\pm t\), feed the canonical lift graph directly to the existing low-rank integer carrier machinery.

Do not return to a one-direction derivative fibre: checkpoint 102 has extracted the stronger two-direction flatness forced by the joint small-doubling branch.

No global \`STATUS.md\` / \`HANDOFF.md\` edit is made.
