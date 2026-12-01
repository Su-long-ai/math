# Pooled translated score-conductor fourth cuts for pure cubes

The earlier [pure-cube zero-residue cut](ambient-native-fourth-via-quadratic-lattice-envelope.md#4-pure-cubes-with-a-large-zero-residue-score-conductor)
extends to **every translated residue** at essentially
the same independent conductor scale. The bound is
linear in actual mass, so it can be pooled over all
residues without a factor for the modulus. The
[noncritical derivative-discriminant proof](noncritical-cubic-large-score-conductor-fourth.md)
does not cover this cubic directly.

Keep \(M\asymp n^2\), named light \((p,q,i,j)\)-banks with
\(P=n^a,\ q\asymp Q=n^{1/2+\beta},\ 0\le\beta<1/6\),
the true own-row cap \(M^\eta n/P\), and scores
\(v=x^3-y^3\ne0\) of actual chords with \(q\mid x-y\).
Let the actual weights be in \([0,1]\). For each bank
fix independently of the phase an integer \(d\), coprime
to \(q\), at polynomial height, such that
\(d\ge d_*=n^{3-\omega}\) for \(0\le\omega\le1/10\).
Write \(G_{v_0}\) for the actual chord phase in the
translated score class \(v\equiv v_0\bmod d\), and
\(W_{v_0}\) for its actual raw mass. Uniformly in the
residue,
\[
 \boxed{\qquad
       \|G_{v_0}\|_4^4\ll M^\eta n^{2+\omega}W_{v_0}.
       \qquad}                                                \tag{1}
\]
Thus \(\sum_{v_0\bmod d}\|G_{v_0}\|_4^4
\ll M^\eta n^{2+\omega} W\), where \(W\) is the whole
actual mass. Combined with the [coherent coupling criterion](coherent-translated-score-residue-fourth-cut.md),
the named-bank aggregate cuts a prescribed bounded-degree
coherent residue graph, with degree \(J\), whenever
\(\log_n J+6a+4\beta+\omega<2\delta\) at \(B_4\),
with strict margin. It does not force the independent
conductor or such a coupling.

## 1. Remove the exact common cubic depth

At each \(\ell^e\Vert d\), set
\[
 v_\ell(g)=\min(v_\ell(x),v_\ell(y),\lceil e/3\rceil).
\]
Put \(x=gx_0,\ y=gy_0,\ X\asymp M/g\) and
\(d'=d/(d,g^3)\). There are divisor-many such \(g\).
Writing \(a_0=(d,g^3)\), the congruence requires
\(a_0\mid v_0\), and \(g^3/a_0\) is a unit modulo
\(d'\). Dividing by \(a_0\) therefore gives one
prescribed translated score
\[
     x_0^3-y_0^3\equiv v_0'\pmod {d'},\qquad
     d'\ge d/g^3 .
\]
At each prime of \(d'\), at least one of \(x_0,y_0\)
is a unit, by the actual definition of \(g\).
The native \(q\) condition is preserved since
\(q\nmid d\) and hence \(q\nmid g\).
Integer rescaling of the scores by \(g^3\) preserves
the exact moment on that piece.

We will also use the true mass bound
\[
      W_g\ll M^\eta(n/P)
                    \left(1+\frac{M g}{q d^{2/3}}\right).
                                                                  \tag{2}
\]
For \(\ell^e\Vert d'\), fixing the other endpoint
gives an actual cube-root congruence with a prescribed
right side. In the unsaturated case, a solution
endpoint of valuation \(t<e/3\) has only boundedly many
lanes of pitch \(\ell^{e-2t}\), by dividing out
\(\ell^{3t}\) and solving the unit cube. In the
saturated case there is one lane of pitch
\(\ell^{\lceil e/3\rceil}\). Encode these losses
by \(L_z=\prod_{\ell^e\Vert d'}\ell^{\min(2v_\ell(z),\lfloor2e/3\rfloor)}\)
for \(z=x_0,y_0\), so the genuine pitch is \(d'/L_z\).
In each prime one loss exponent vanishes and the
other is at most \(2e/3\), giving
\(L_{x_0}L_{y_0}\le d'^{2/3}\).
There are divisor-many ordered loss patterns.
Use the orientation with smaller loss as the target
endpoint. Choose the other in its actual own row,
at cost \(M^\eta n/P\); this remains a cardinality
bound after dividing by \(g\) even if \(p\mid g\).
The target lanes have pitch at least \(d'^{2/3}\),
coprime to \(q\), so they combine independently
with the native contact. Their physical size is
\(O(X)\), proving (2). No uniform distribution of
either root is used.

## 2. The loss of center pitch forces a true unit-cube length lane

On the compressed piece let \(h=x_0-y_0\ne0\),
\(S=x_0+y_0\), \(U=3S\), \(c=(d',|h|)\), \(m=d'/c\),
and \(H=h/c\). In particular \(c\mid v_0'\)
and \(H\) is a unit modulo \(m\). The true identity
\[
        12(x_0^3-y_0^3)=h[U^2+3h^2]
\]
gives \(U^2\equiv-3c^2H^2+12(v_0'/c)/H\bmod m\).
Use \(\rho=\prod_{\ell^e\Vert m}
\ell^{\min(v_\ell(U),\lfloor e/2\rfloor)}\).
At a fixed real \(h\) the centers lie in divisor-many
lanes of pitch \(\gg m/\rho\), by the square-root
argument, losing only the fixed factor \(3\) in
passing from \(U\) to \(S\).

At each \(\ell^j\Vert\rho\), the actual lengths satisfy
\[
                    3c^2H^3\equiv12(v_0'/c)
                                           \pmod{\ell^{2j}} .
                                                                  \tag{3}
\]
If \(\ell>3\), then \(S\equiv0\bmod\ell\), and \(h\)
cannot also vanish: that would make **both**
normalized roots nonunits, which has already been
excluded at every prime of \(d'\). Hence \(c\) is
a unit and (3) is a unit cube congruence of pitch
\(\ell^{2j}\), with at most three lanes.
At \(\ell=2\), if \(j\ge2\), then \(S\equiv0\bmod4\);
the actual normalized roots are both odd, so
\(h\equiv2\bmod4\), \(v_2(c)=1\). Divide (3) by
\(2^2\) and solve a unit cube at depth \(2j-2\).
When \(j=1\) losing the entire factor \(2^2\) is
harmless. At \(\ell=3\), if \(j\ge2\) then \(3\mid S\);
the same unit-endpoint argument gives \(3\nmid h\)
and \(3\nmid c\). Divide by \(3\) in (3) and solve
the remaining unit cube at depth \(2j-1\).
For \(j=1\) one may simply lose that factor \(3^2\).
Thus \(H\) has divisor-many actual lanes at pitch
\(\gg\rho^2\). The actual native \(q\) also divides
\(H\), independently. In physical \(h=cH\)
coordinates this gives a true length pitch
\(\gg q c\rho^2\), not just an ambient count of \(h\).

The resulting lengths and center count per length are
\[
    N\ll M^\eta(1+X/(q c\rho^2)),\qquad
    K\ll M^\eta(1+X\rho/m).                                    \tag{4}
\]

## 3. Weighted closure and boundary regimes

Apply exact [length-divisor orthogonality](scalar-divisor-orthogonality-for-native-length-banks.md)
to every fixed \((g,c,\rho)\) piece. At a fixed
nonzero \(h\) the scores have a quadratic center
dependence, so the weighted fourth bound is
\(M^\eta K W_h\), also at the zero two-square norm.
Thus the whole fourth in a piece is bounded by
\(M^\eta N^2 K\) times its own actual mass. The trivial
supremum combined with the exact binary divisor \(L^2\)
also bounds each fourth by \(M^\eta W_g^2\) times its
own mass.

For \(g\ge d_*^{1/3}\), the unconditioned compressed
height \(X\) already gives \(N\ll X/q,\ K\ll X\), or
no edges if the native pitch is too large. The
coefficient \(N^2K\) is at most
\(M^\eta M^3/(q^2 d_*)\ll M^\eta n^{2+\omega}\).
For smaller \(g\), if both pitches in (4) are at
most \(O(X)\), then
\[
         N^2K\ll M^\eta\frac{X^3}{q^2 d' c\rho^3}
                 \ll M^\eta\frac{M^3}{q^2 d}
                 \ll M^\eta n^{2+\omega}.
\]
If the length pitch exceeds \(X\), the divisor-many
lengths each have at most \(M^\eta n/P\) actual
mates, and \(N^2K\ll M^\eta n\) by using that
true count as \(K\). If instead only the center
pitch exceeds \(X\), \(K\ll M^\eta\) and
\(N^2\ll M^\eta(1+X/q)^2\) suffices whenever
\(g\ge n^{1/2-\beta-\omega/2}\).
For smaller \(g\), (2) gives
\(W_g\ll M^\eta(n/P)(1+n^{-2\beta+\omega/6})\);
its square is at most \(M^\eta n^{2+\omega}\).
This proves (1) on every actual divisor piece.
Take Minkowski over a divisor-size number of
pieces *within each residue*, then sum by the
literal disjoint weighted masses. The usual
\(\sum_{p,q,i,j}W\ll M^\eta P n^2\) attaches
\(q\) from the true nonzero ordinary length.
These are positive integrated exact bounds,
not pointwise bounds on sparse real phases.

[Exact regression](../experiments/pure_cube_translated_conductor_checks.py)
checks the compressed translated score, complementarity
of the endpoint losses, and the unit-cube length lane,
including the fixed losses at \(2,3\).
