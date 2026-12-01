# Fixed nonzero levels are almost injective in the two-chord product

**Status: PROVED.**  This is an A07 pointwise fixed-level theorem.  It does not prove the full bound \(c_t\ll M^\eta n\), but it adds a new near-injective arithmetic coordinate on every nonzero level.

Let \(P(X)=aX^3+bX^2+cX+d\), \(a\ne0\), and put
\[
z=3ax+b,\qquad f(z)=z^3+\kappa z,
\]
so balanced scalar differences for \(P\) become fixed nonzero scalar differences for \(f\), up to the fixed factor \(27a^2\).

Work in transformed integer coordinates \(u_i\) and use the sign pattern
\[
\tau=f(u_1)-f(u_2)-f(u_3)+f(u_4)\ne0.
\]
For a four-distinct record put
\[
d_1=u_1-u_2,\qquad d_2=u_3-u_4,
\]
\[
s_1=u_1+u_2,\qquad s_2=u_3+u_4,
\]
and define the two-chord product
\[
J=d_1d_2\ne0. \tag{1}
\]
In the original physical coordinates this is just the fixed nonzero scalar multiple
\[
J=(3a)^2(x-y)(z-w),
\]
so cardinality and multiplicity conclusions transfer unchanged.

## 1. Exact chord-product fibre equation

The binary cubic identity
\[
4(f(x)-f(y))
=(x-y)\bigl((x-y)^2+3(x+y)^2+4\kappa\bigr)
\]
gives
\[
4\tau
=d_1(d_1^2+3s_1^2+4\kappa)
-d_2(d_2^2+3s_2^2+4\kappa). \tag{2}
\]
For fixed ordered gaps \(d_1,d_2\), define
\[
K=4\tau-d_1^3+d_2^3-4\kappa(d_1-d_2). \tag{3}
\]
Then every record satisfies the binary quadratic norm equation
\[
3d_1s_1^2-3d_2s_2^2=K. \tag{4}
\]

Fix \(J\ne0\).  There are only divisor-many ordered pairs
\[
d_1d_2=J,
\]
uniformly \(O_\eta(M^\eta)\), because all transformed coordinates have polynomial height in \(M\).

If \(K\ne0\), the uniform quadratic norm estimate from pair-sum-norm-bands.md applies directly to (4): for each fixed gap pair there are
\[
O_{P,\eta}(M^\eta)
\]
integer pairs \((s_1,s_2)\) in the physical box.  The gaps and sums recover the four endpoints uniquely, subject only to parity and membership restrictions.

Therefore, for the **nonresonant** subfamily \(K\ne0\),
\[
\boxed{
m^{\rm nr}_{\tau,J}\ll_{P,\eta}M^\eta
} \tag{5}
\]
uniformly in every nonzero scalar level \(\tau\) and every nonzero chord product \(J\).

This remains true for an arbitrary marked subfamily because its multiplicities are pointwise dominated by the full ones.

## 2. The homogeneous norm exception is globally thin on one nonzero level

The only failure of the norm argument is
\[
K=0. \tag{6}
\]
This exception is much thinner than it first appears.

Put
\[
h=d_1-d_2,\qquad g=d_1+d_2.
\]
From (3) and \(K=0\),
\[
4\tau=(d_1-d_2)(d_1^2+d_1d_2+d_2^2+4\kappa). \tag{7}
\]
Since \(\tau\ne0\), \(h\ne0\).  Equivalently,
\[
\boxed{
16\tau=h(3g^2+h^2+16\kappa).
} \tag{8}
\]
Hence
\[
h\mid16\tau. \tag{9}
\]
For each signed divisor \(h\), equation (8) fixes \(g^2\), and therefore gives at most two integer values of \(g\).  Since \(|\tau|\ll_P M^3\), the divisor bound shows that only
\[
O_{P,\eta}(M^\eta) \tag{10}
\]
ordered gap pairs \((d_1,d_2)\) can be resonant anywhere on the entire fixed nonzero level.

For one resonant gap pair, (4) becomes
\[
d_1s_1^2=d_2s_2^2. \tag{11}
\]
If \(d_1d_2<0\), only \(s_1=s_2=0\) can occur.  If \(d_1d_2>0\), either there is no nonzero rational solution, or (11) is the union of at most two rational lines in the \((s_1,s_2)\)-plane.  Along either line, fixing one actual endpoint \(u_1\) fixes \(s_1\) and hence the whole record.  Thus each line contributes at most \(n\) actual records.

Consequently the complete resonant part of one nonzero level satisfies
\[
\boxed{
\sum_J m^{\rm res}_{\tau,J}\ll_{P,\eta}M^\eta n.
} \tag{12}
\]
These are precisely fixed-gap one-parameter affine-line components.  The estimate is pointwise in \(\tau\); it does not require the global line-pair bound.

## 3. Chord-product dispersion on every superlinear fixed level

Let
\[
m_\tau^{\rm nr}=\sum_Jm^{\rm nr}_{\tau,J}.
\]
From (5),
\[
\sum_J (m^{\rm nr}_{\tau,J})^2
\le \bigl(\max_Jm^{\rm nr}_{\tau,J}\bigr)m_\tau^{\rm nr}
\ll M^\eta m_\tau^{\rm nr}. \tag{13}
\]
Hence both ordinary and effective support obey
\[
\boxed{
\#\{J:m^{\rm nr}_{\tau,J}>0\}
\gg M^{-\eta}m_\tau^{\rm nr}.
} \tag{14}
\]

Thus if a nonzero scalar fibre has a fixed-power superlinear excess,
\[
m_\tau\ge n^{1+\delta},
\]
then after deleting the target-sized resonant part (12), it realizes
\[
\boxed{
n^{1+\delta-o(1)}
}
\]
distinct nonzero chord products \(J\).  In this coordinate the nonlinear remainder is nearly injective: it cannot concentrate on a short chord-product menu.

There is also a global nonresonant collision budget.  Since the total number of four-root records is at most \(n^4\),
\[
\boxed{
\sum_{\tau,J}(m^{\rm nr}_{\tau,J})^2
\ll_{P,\eta}M^\eta n^4.
} \tag{15}
\]
This has the same strength, on the nonlinear part, as the existing fixed-resultant collision budget.

## 4. Interface with the latest main-branch smooth secants

For the two chords define
\[
\Delta=d_1d_2(s_2-s_1)=J(s_2-s_1).
\]
The exact identity already checked in generic-first-prime-smooth-secants.md is
\[
\boxed{
\Delta^2=J(Jh^2+4R),
} \tag{16}
\]
where \(R\) is the four-point resultant.

The latest first-prime cleanup keeps the heavy secants away from the zero loci of the two chord gaps, \(h\), \(R\) and \(\Delta\) modulo the retained prime.  Equation (14) now says that, at a genuinely superlinear fixed level, the nonlinear records are broad not only in the previously known resultant coordinate but also in the internal chord product \(J\).

This gives a new two-coordinate arithmetic interface:
\[
(J,R)\quad\text{linked by the square constraint (16)}.
\]
A future argument can therefore try to show that a very large family cannot be simultaneously near-injective in \(J\) and \(R\) while satisfying (16) and the quartic \((h,q,R)\) identity.

## 5. What is still open

This theorem does **not** bound the number of distinct \(J\)'s.  Indeed a hypothetical bad level is now forced to use almost one new chord product per nonlinear record.  Summing (5) over all possible \(J\) would simply lose the target.

The successor is therefore not another fixed-\(J\) fibre estimate.  It is a cross-\(J\) incidence/energy statement using (16), ideally together with the broad resultant support and the smooth first-prime mark.

Exact finite regressions are in experiments/fixed_level_chord_product_checks.py.


## 6. Both opposite-sign matchings are simultaneously sparse

There are two perfect matchings between the two positive and two negative slots.  In transformed coordinates define
\[
A=(u_1-u_2)(u_4-u_3),\qquad
B=(u_1-u_3)(u_4-u_2). \tag{17}
\]
The theorem above applies to \(A\) directly (up to the harmless orientation sign in \(J\)), and after swapping the two negative slots it applies identically to \(B\).

For each matching the resonant set has pointwise mass \(O(M^\eta n)\).  Hence, on any fixed-power superlinear level, delete the union of the two target-sized resonant sets.  On the surviving family,
\[
\max_A m_{\tau,A}\ll M^\eta,\qquad
\max_B m_{\tau,B}\ll M^\eta. \tag{18}
\]
But the four-point resultant factors exactly as
\[
\boxed{R=AB.} \tag{19}
\]
The existing fixed-resultant theorem also gives
\[
\max_R m_{\tau,R}\ll M^\eta. \tag{20}
\]

Therefore a hypothetical superlinear fixed level contains, after target-sized deletion, a bounded-degree bipartite factor graph
\[
A\longleftrightarrow B,\qquad R=AB,
\]
with
\[
|E|=m_\tau^{\rm good},\qquad
|V_A|,|V_B|,|\{R\}|\gg M^{-\eta}|E|. \tag{21}
\]
So the residual is not merely broad in resultants: it is simultaneously broad in **both internal factors of each resultant**.

This is a sharper interface with the resultant-energy workstream.  Any successful multiplicative-energy or gcd argument may now work at the factor level instead of treating \(R\) as an opaque quartic value.  In particular, concentration on a bounded menu of either opposite-sign gap product is already impossible at a bad nonzero fixed level.

The newest main-branch smooth-secant cleanup is compatible with this reduction: its retained first-prime records have both chord gaps, \(h\), \(R\), and the secant determinant nonzero modulo the mark, and it may additionally avoid any bounded menu of finite-field secant slopes.  This does not solve levels such as \(\tau=\pm1\), which have no useful prime divisor; the factor-graph theorem is integer and applies uniformly to every nonzero \(\tau\).


## 7. A third near-injective product: the two side sums

The same norm mechanism is not restricted to opposite-sign chords.  Rewrite the level as
\[
\tau=[f(u_1)+f(u_4)]-[f(u_2)+f(u_3)].
\]
For one same-sign pair,
\[
4(f(x)+f(y))
=(x+y)\bigl((x+y)^2+3(x-y)^2+4\kappa\bigr). \tag{22}
\]
Thus the proof of Sections 1--3 applies verbatim with "gap" and "sum" interchanged inside each same-sign pair.

Define
\[
C=(u_1+u_4)(u_2+u_3). \tag{23}
\]
When \(C\ne0\), outside the corresponding homogeneous norm resonance,
\[
\boxed{
m^{\rm nr}_{\tau,C}\ll M^\eta.
} \tag{24}
\]
The resonant equation again has the form
\[
16\tau=h_C(3g_C^2+h_C^2+16\kappa),
\]
so \(h_C\mid16\tau\), leaving divisor-many resonant pair-sum choices and at most two one-parameter components for each.  Their total pointwise mass is
\[
O(M^\eta n). \tag{25}
\]

The zero-factor case is also target-sized.  If, for example, \(u_1+u_4=0\), oddness gives \(f(u_1)+f(u_4)=0\); the other same-sign pair must represent the fixed nonzero value \(-\tau\).  Its sum divides a fixed multiple of \(\tau\), and its difference is then fixed up to \(O(M^\eta)\) choices.  Choosing the reflected first endpoint costs at most \(n\).  The other zero-factor case is symmetric.

Therefore after deleting a union of \(O(M^\eta n)\) records from a fixed nonzero level, all three product coordinates
\[
\boxed{
A=(u_1-u_2)(u_4-u_3),\quad
B=(u_1-u_3)(u_4-u_2),\quad
C=(u_1+u_4)(u_2+u_3)
} \tag{26}
\]
have subpower fibres:
\[
\max_A m_{\tau,A},\quad
\max_B m_{\tau,B},\quad
\max_C m_{\tau,C}
\ll M^\eta. \tag{27}
\]

Thus a fixed-power superlinear fibre is forced to occupy \(m_\tau M^{-o(1)}\) values in **three genuinely different quadratic coordinates**.  The first two resolve the two internal factors \(R=AB\); the third records absolute side-centre information and is not translation-invariant.  This is the first A07 structural constraint here that simultaneously sees the resultant factorization and the global placement of the two signed sides.

A useful exact companion identity is
\[
A-B=(u_1-u_4)(u_2-u_3), \tag{28}
\]
so \(A,B,C\) together control products of both same-sign sums and same-sign differences.  No claim is made yet that their joint image is small.


## 8. Any two of the three product coordinates have subpower fibres

The three-product dispersion can be sharpened: no resonant deletion is needed once **two** of \(A,B,C\) are fixed.

Introduce the side coordinates
\[
P=u_1+u_4,\qquad N=u_2+u_3,\qquad
r=u_1-u_4,\qquad s=u_2-u_3,
\]
and then
\[
h=P-N,\qquad T=P+N,\qquad
u=r+s,\qquad v=r-s.
\]
A direct calculation gives
\[
\boxed{
A=\frac{h^2-v^2}{4},\qquad
B=\frac{h^2-u^2}{4},\qquad
C=\frac{T^2-h^2}{4}.
} \tag{29}
\]
The fixed scalar level is
\[
\boxed{
16\tau
=
3hT^2+6Tuv+h^3+16\kappa h+3h(u^2+v^2).
} \tag{30}
\]

### Fixed \((A,B)\)

If \(A\ne0\), then
\[
(h-v)(h+v)=4A
\]
gives divisor-many integer pairs \((h,v)\).  For each, \(B\) fixes \(u^2=h^2-4B\), and (30) is a quadratic equation in \(T\) when \(h\ne0\).  If \(h=0\), (30) reduces to
\[
6uvT=16\tau,
\]
so \(T\) is unique whenever a solution exists.

If \(A=0\) but \(B\ne0\), interchange \(u,v\).  If \(A=B=0\), then \(u=\pm h,\ v=\pm h\).  The case \(h=0\) would force \(\tau=0\), impossible.  Hence
\[
16\tau
=
h\left(3T^2+6\sigma hT+7h^2+16\kappa\right),
\qquad \sigma\in\{\pm1\},
\]
so \(h\mid16\tau\); there are divisor-many \(h\), followed by at most two \(T\)'s.

Thus
\[
\boxed{
m_{\tau,A,B}\ll_{P,\eta}M^\eta.
} \tag{31}
\]

### Fixed \((A,C)\) and \((B,C)\)

If \(A\ne0\), the same factorization fixes \((h,v)\) divisor-many ways, while
\[
(T-h)(T+h)=4C
\]
fixes \(T\) up to two choices once \(h\) is known.  Equation (30) is then quadratic in \(u\) (or linear if \(h=0\)).

If \(A=0\) but \(C\ne0\), use the divisor factorization of \(4C\) first and then \(v=\pm h\).  If \(A=C=0\), then \(v=\pm h,\ T=\pm h\); again \(h=0\) contradicts \(\tau\ne0\), and (30) shows \(h\mid16\tau\), after which \(u\) satisfies a quadratic equation.

Therefore
\[
\boxed{
m_{\tau,A,C}+m_{\tau,B,C}\ll_{P,\eta}M^\eta
} \tag{32}
\]
uniformly, with the two terms understood separately.

Equivalently, for every marked family on one nonzero level,
\[
\max_{A,B}m_{A,B},
\quad
\max_{A,C}m_{A,C},
\quad
\max_{B,C}m_{B,C}
\ll M^\eta. \tag{33}
\]

This kills the one-parameter homogeneous norm resonances automatically: a resonant line for one product cannot remain a high-multiplicity fibre after any second product coordinate is prescribed.

The associated pair-projection collision budgets are
\[
\sum_{A,B}m_{A,B}^2
+\sum_{A,C}m_{A,C}^2
+\sum_{B,C}m_{B,C}^2
\ll M^\eta m_\tau. \tag{34}
\]
Hence a bad fixed level is not only broad in each coordinate separately; every two-coordinate projection is also almost collision-free.


## 9. The full three-product map has absolute fibre at most 48

The three coordinates are not only pairwise sparse: together they give a uniformly finite algebraic coordinate system on every fixed nonzero level.

From (29),
\[
T^2=h^2+4C,\qquad
u^2=h^2-4B,\qquad
v^2=h^2-4A. \tag{35}
\]
Substitute these squares into (30) and divide by two:
\[
8\tau
=
5h^3+6h(C-A-B)+8\kappa h+3Tuv. \tag{36}
\]
Squaring once eliminates the three remaining sign choices:
\[
\boxed{
\left(
8\tau-5h^3-6h(C-A-B)-8\kappa h
\right)^2
=
9(h^2+4C)(h^2-4A)(h^2-4B).
} \tag{37}
\]
As a polynomial in \(h\), the left minus right side has leading term
\[
16h^6.
\]
Hence it is never the zero polynomial and has at most six complex roots.

For each possible \(h\), equations (35) give at most two choices each for \(T,u,v\).  Then
\[
P=(T+h)/2,\quad N=(T-h)/2,\quad
r=(u+v)/2,\quad s=(u-v)/2
\]
and finally the four \(u_i\) are uniquely recovered.  Squaring in (37) can only add spurious candidates, so it is harmless for an upper bound.

Therefore
\[
\boxed{
m_{\tau,A,B,C}\le48
} \tag{38}
\]
for every fixed cubic, every nonzero transformed scalar level, and every integer triple \((A,B,C)\).

This exact degree bound is independent of the sparse set \(A\), the ambient height \(M\), and all divisor estimates.  It makes the surviving fixed-level family a bounded-multiplicity 3-partite 3-uniform incidence set on the coordinate classes \(A,B,C\), with pair codegrees \(M^{o(1)}\) from (31)--(33).


## 10. Obstruction: the three-product image is full-dimensional

Equation (38) has an important negative consequence.  Fix a nonzero scalar level \(\tau\) over \(\mathbb Q\).  Its affine level hypersurface has dimension three.  The map
\[
(u_1,u_2,u_3,u_4)\longmapsto(A,B,C)
\]
has fibres of absolute size at most 48 on that level.  By the dimension theorem, the Zariski closure of its image therefore has dimension three, hence is all of \(\mathbb A^3\).

Consequently:

\[
\boxed{
\text{there is no nonzero polynomial }F_{\tau}(A,B,C)
\text{ that vanishes identically on the whole fixed level.}
} \tag{39}
\]

So a successor that merely eliminates the roots in search of one additional universal algebraic relation among \(A,B,C\) cannot work.  The triple is already a genuine finite coordinate system on the three-dimensional level.

What remains available is arithmetic rather than dimension:

* the square/difference factorizations in (29);
* divisor sparsity of fixed one- and two-coordinate fibres;
* membership of the recovered roots in the same sparse one-dimensional set;
* pairwise comparisons of two records, including A03's nondegenerate resultant-difference code;
* prime/secant information when a useful divisor of the scalar level exists.

This obstruction is useful because it prevents spending the next A07 round on a dimension-reduction identity that cannot exist.
