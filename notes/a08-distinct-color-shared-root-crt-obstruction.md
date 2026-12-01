# A08: distinct-color shared-root rectangles are CRT-independent

Status: **PROVED obstruction / replacement theorem.**

A08.6 showed that private generic first-prime rows can be translated
independently.  This note imposes the next missing ingredient: **actual shared
root-pair provenance**.

Even that does not create a pointwise relation when the incident edges use
different coprime prime colors.

More generally, any finite root-pair graph whose edges carry pairwise
distinct primes can realize arbitrary compatible local first-prime templates
edge by edge by the Chinese remainder theorem.

Therefore the live colored gain cannot come from shared roots plus local
genericity alone.  It must exploit **prime-color reuse together with
quantitative bounded-height / high-density information**.

## 1. CRT gluing theorem for a colored root-pair graph

Let
\[
G=(\mathcal U,\mathcal V,E)
\]
be a finite bipartite graph.

For every outer vertex \(U\in\mathcal U\), introduce two integer root
variables
\[
x_U,\ w_U.
\]
For every inner vertex \(V\in\mathcal V\), introduce
\[
y_V,\ z_V.
\]

For every edge
\[
e=(U,V)
\]
choose a prime \(p_e\), with the primes pairwise distinct over \(E\), and
choose an arbitrary residue template
\[
(\bar x_e,\bar y_e,\bar z_e,\bar w_e)\in\mathbf F_{p_e}^4.
\]
Assume only that this four-tuple is a valid local generic first-prime
template for the cubic under study.

Impose on the four root variables incident to \(e\):
\[
x_U\equiv\bar x_e,\qquad
y_V\equiv\bar y_e,\qquad
z_V\equiv\bar z_e,\qquad
w_U\equiv\bar w_e
\pmod{p_e}. \tag{1}
\]

Fix one root variable, say \(x_U\).  Its congruence conditions come from the
distinct primes on edges incident to \(U\):
\[
x_U\equiv \bar x_e\pmod{p_e},
\qquad e\ni U.
\]
The moduli are pairwise coprime, so CRT gives a simultaneous integer
solution.  The same argument applies independently to every
\(w_U,y_V,z_V\).

Thus all edge templates can be realized simultaneously by one integer
root-pair graph.

Finally, after one CRT solution is chosen, each root variable may be shifted
by an arbitrary multiple of the product of its incident edge primes.  Hence
one may make all physical roots positive and pairwise distinct without
changing any edge residue template.

We obtain:

\[
\boxed{
\text{finite shared-root graphs with distinct prime colors have no
pointwise cross-edge residue obstruction.}
} \tag{2}
\]

This is a genuine shared-root statement, not the disjoint-row gluing of
A08.6.

## 2. Consequence for local first-prime geometry

Take every edge template in (1) from the current retained generic locus.
Then every physical edge
\[
(x_U,y_V,z_V,w_U)
\]
simultaneously satisfies at its own prime \(p_e\):

- \(p_e\mid t_e\);
- all six root-score contrasts are nonzero;
- \(p_e\nmid h_eq_eR_e\Delta_e\);
- its two chords lie on the same nonzero smooth score cubic;
- its secant avoids any preassigned bounded exceptional slope menu.

These conditions create **no compatibility equation between two edges of
different colors**, even when those edges share an outer pair, share an inner
pair, or lie in the same genuine root-pair rectangle.

Any proposed pointwise relation among distinct colors can therefore be
destroyed simply by choosing the local templates independently before the CRT
lift, unless that relation is a tautology of the underlying shared integer
roots.

## 3. Explicit \(2\times2\) eight-root rectangle

Take outer pair vertices
\[
U_0=(x_0,w_0)=(1,2),
\]
\[
U_1=(x_1,w_1)=(14804,29608),
\]
and inner pair vertices
\[
V_0=(y_0,z_0)=(11413,9677),
\]
\[
V_1=(y_1,z_1)=(14017,13251).
\]
All eight underlying roots are distinct.

Color the four edges by
\[
p_{00}=101,\quad
p_{01}=107,\quad
p_{10}=113,\quad
p_{11}=131.
\]

The four edge tuples reduce to
\[
\begin{array}{c|c}
p&(x,y,z,w)\pmod p\\ \hline
101&(1,0,82,2)\\
107&(1,0,90,2)\\
113&(1,0,72,2)\\
131&(1,0,20,2).
\end{array}
\tag{3}
\]
Each pair of chords has common score residue \(1\).

Their generic residue invariants
\[
(h,q,R,\Delta,\mu)
\]
are
\[
(22,48,32,75,10)\pmod{101},
\]
\[
(20,37,42,90,65)\pmod{107},
\]
\[
(44,19,109,25,42)\pmod{113},
\]
\[
(114,129,29,116,86)\pmod{131},
\]
and in each case
\[
1+3\mu^2\not\equiv0.
\]

Thus all four edges are simultaneously valid current-main generic
first-prime records, with four different colors, on one genuine shared-root
rectangle.

## 4. The rectangle is fully nondegenerate over the integers

As always for a real root-pair rectangle,
\[
\Delta_\square t
=
\Delta_\square h
=
\Delta_\square q
=0.
\]
For the explicit certificate, however, the nontrivial resultant data are
genuinely nondegenerate.

Using A04's canonical pair coordinates, the intrinsic determinant is
\[
\boxed{\mathcal D=-821272736\ne0.} \tag{4}
\]

The mixed resultant difference is
\[
\boxed{
\Delta_\square R
=
-28286203823978208
\ne0.
} \tag{5}
\]

Fix the outer pair-pair \((U_0,U_1)\).  Its common-neighbor shift is
\[
(\Delta t,\Delta h,\Delta q)
=
(-29199790714167,\,-44409,\,-1095792075).
\tag{6}
\]
For the pure cube, A09's shifted-normal-form resonance parameter is
\[
\xi=3\Delta q,
\]
so here
\[
\boxed{\xi=-3287376225\ne0.} \tag{7}
\]

The two actual common neighbors already give two different exact resultant
differences:
\[
R(U_0,V_0)-R(U_1,V_0)
=
5885989004588535,
\]
\[
R(U_0,V_1)-R(U_1,V_1)
=
34172192828566743.
\tag{8}
\]

Thus this single shared-root colored rectangle simultaneously avoids:

- A04's intrinsic determinant-zero branch;
- the mixed-resultant zero branch;
- A09's shifted square-normal-form resonance;
- constant resultant difference across the two common neighbors.

The four finite-field secant slopes are also independently
\[
10,\ 65,\ 42,\ 86
\]
in their respective prime fields.

## 5. What this refutes

Any pointwise statement of the following shape is false:

> a shared-root/common-neighbor rectangle whose edges are all generic
> first-prime records must align the two prime colors through a low-degree
> local relation, force determinant zero, force mixed resultant zero, or
> force a fixed resultant difference.

Distinct prime colors are CRT-independent.  A finite rectangle does not know
enough to contradict them.

This also explains why A09's successful statements are **aggregate
expansion** theorems rather than pointwise identities.

## 6. Strongest surviving replacement

The only source of genuine cross-color rigidity left by this obstruction is
quantitative reuse of the **same prime color**.

If an edge uses a new coprime prime, its local residue constraints can be
inserted independently by CRT.  Compatibility becomes nontrivial only when:

1. one prime labels many edges, so the same modulus sees many shared roots;
2. the integer roots are restricted to one bounded interval \([1,M]\);
3. many such high-codegree colored rows coexist inside the same \(n\)-point
   input;
4. the signed conditional weights are retained rather than replaced by
   absolute values.

Hence the correct successor is not “shared roots imply alignment,” but:

> **high-multiplicity reuse of a prime color on a bounded-height dense
> root-pair graph must create a signed/incidence gain.**

That is exactly the scale-sensitive feature absent from the CRT construction.

## 7. Next A08 target

Test the first genuinely non-CRT regime: **repeat one prime on two or more
edges of a shared-root rectangle.**

The next finite search should classify which two-edge color-sharing patterns
still admit fully generic nondegenerate rectangles and what residue relations
are genuinely forced.

In particular:
- same prime on a common-neighbor two-path;
- same prime on opposite rectangle edges;
- same prime on all four edges.

Any forced identity found there is a real candidate for A01/A02/A04/A09;
any surviving exact model will further narrow the colored theorem.
