# Exact rectangle completions in a carry-free signed cycle

A true alternating cycle with actual integer axis potentials has a
one-hole completion from its scalar score and a two-hole completion
from its quadratic and cubic scores and **one** true side. These
are fixed-score arithmetic caps, not an assertion that the long
Schur lower is dominated. In the two-hole result, a narrow
carry-free representation across the two exposed paths is
essential.

Use actual roots of height \(O(M)\) on a common nonzero-sign
injective piece of \(f(x)=x^3+kx\). A carry-free cycle has actual
coordinate representation
\[
          x_{ij}=x_0+Bu_i+Cv_j
\]
for its occupied corners, with fixed nonzero integer axes
\(B,C\) of polynomial height in \(M\). For a cycle of length
\(2h\), use the ordered positive corners \((u_i,v_i)\)
and negative corners \((u_{i+1},v_i)\), cyclically in
\(i=1,\ldots,h\). On a simple cycle both lists of vertex
coordinates are distinct, and all \(2h\) occupied corners
are distinct actual roots. A virtual corner is a polynomial
evaluation at a reconstructed integer, not an additional
member of the root set.

## 1. One missing triple of actual vertices

Omit three consecutive roots of the signs minus, plus,
minus. Rotating indices, they are
\((u_2,v_1),(u_2,v_2),(u_3,v_2)\). The other \(2h-3\)
roots form one connected alternating path. Walking along
that path separately adds the actual horizontal root
gaps and the actual vertical root gaps; thus the virtual
corner \((u_3,v_1)\), of physical value \(w\), is known
from the exposed real roots. This uses literal closure
of the two potentials, not merely zero net congruence.

The three hidden roots are \(w+a,w+b,w+a+b\), with
the first two negative and the third positive, where
\(a\in B\mathbb Z\) and \(b\in C\mathbb Z\) are nonzero.
The full scalar score, after subtracting the exposed
part and adding \(f(w)\), prescribes the exact value
\[
        f(w+a+b)-f(w+a)-f(w+b)+f(w)
                           =3ab(2w+a+b).                       \tag{1}
\]
The factor \(2w+a+b\) is the sum of two **actual** roots
\(w+a,w+b\), so is nonzero regardless of the sign of
\(w\). Hence a genuine completion has a nonzero
right side. Signed divisors determine \(a,b\) and
then all three actual roots. This proves a uniform
\(O(M^\eta n^{2h-3})\) fixed-score bound with no free
band of actual prime labels: the exposed path includes
both kinds of true nonzero contact when \(h\ge3\), so
each prime label attaches by a genuine gap. With fixed
axes and a cap \(\mu\) on the actual number of roots
available at each turn, exposing the path costs only
\(O(n\mu^{2h-4})\).

For \(h=3\), this is the split into two actual
three-corner rectangles sharing the same virtual
corner. It holds for any prescribed score, not only
zero. For general axes, an exact whole ordinary
signed sum zero itself guarantees closure for an
individual cycle: the sum of the actual horizontal
root steps is, up to orientation, that signed sum,
and the vertical steps have opposite total.
If only a nonzero ordinary carry multiple of
\(\operatorname{lcm}(|B|,|C|)\) is known to occur,
one may instead supply its exact value from
\(O_h(1+M/\operatorname{lcm}(|B|,|C|))\) choices.
Equivalently, after that supply the hidden signed
triple has fixed ordinary and cubic moments, and its
nonzero three pair-sum factors give the same bound.
The two nonzero contacts among its three actual roots
ensure that these factors do not vanish.

## 2. Two missing triples from one genuine side

Use two separated same-parity holes of three consecutive
actual roots each, so that the retained set is two
alternating paths. Assume that \(\gcd(B,C)=1\), and
that the fixed axes and these two paths determine the
two virtual corners \(w_1,w_2\) as literal integers.
For instance, in the actual square-axis setting
\(B=q_0^2,C=s_0^2\) with distinct band primes and
\(q_0^2s_0^2\gg M\), each virtual corner has prescribed
residues from its two exposed boundary vertices,
hence a unique height-\(O_h(M)\) possibility.
Assume also that all actual possible differences
between the two digit side pairs lie in ranges
shorter than the respective opposite axis moduli:
the ambiguity step of \(Bz+Cw\) is
\((C,-B)\). In the square-axis setting this follows
from side digit heights
\(O_h(M/q_0^2),O_h(M/s_0^2)\) and \(q_0^2s_0^2\gg M\).
One need not supply actual heights of the virtual
residues at one of the points by assuming membership.

Write the \(i\)-th hidden triple in the form
\[
               w_i+B a_i,\quad w_i+C b_i,\quad
                         w_i+B a_i+C b_i,
\]
the last having the opposite sign from the first
two. Orient both holes so the first two roots
are negative. Each \(a_i,b_i\) is a nonzero integer.
Put \(P_i=a_i b_i\) and \(T_i=2w_i+B a_i+C b_i\).
After adding the two virtual values as in (1),
the exact residual square and scalar scores determine
\[
                     P_1+P_2=P,\qquad
                     P_1T_1+P_2T_2=K .                       \tag{2}
\]
The normalization factors are \(2BC\) and \(3BC\),
respectively; the linear term cancels in each rectangle.
The residual values in (2) need not be zero when
the *whole-cycle* scores vanish.

**Once one actual side \(a_1\) is supplied, (2) has
only \(O(M^\eta)\) genuine distinct-root completions.**
Indeed \(P_2\ne0\) divides
\[
 E=a_1K-P\big[a_1(2w_1+B a_1)+CP\big].                         \tag{3}
\]
This follows by substituting \(P_1=P\bmod P_2\) into
\(a_1K=a_1 P_1(2w_1+B a_1)+CP_1^2+a_1P_2 T_2\).
If \(E\ne0\), the exact \(P_2\) is a signed divisor,
\(P_1=P-P_2\) fixes \(b_1\), and factoring \(P_2\)
fixes \(a_2,b_2\) up to divisors.

For \(E=0\), write \(L=2w_1+B a_1\). In this case
\[
 K-P_1(L+(C/a_1)P_1)
         =(P-P_1)\big[L+(C/a_1)(P+P_1)\big].
\]
Thus \(T_2-T_1=CP/a_1\), an exact rational equality
requiring the right side to be integral at a genuine
completion. The true short coordinate difference
\((a_2-a_1,b_2-b_1)\) is therefore unique, since
its linear combination with axes \(B,C\) is known.
We now know \(a_2\), and writing \(b_0=b_2-b_1\),
the first equation in (2) is
\(P=(a_1+a_2)b_1+a_2b_0\).
It determines \(b_1\) unless \(a_2=-a_1\).
That exceptional branch has \(P=-a_1b_0\),
and the exact center relation gives
\[
                         w_2-w_1=B a_1-C b_0 .
\]
Then \(w_2+C b_2=w_1+B a_1+C b_1\) and
\(w_2+B a_2+C b_2=w_1+C b_1\):
two of the hidden roots literally repeat across the
holes, forbidden on the actual simple cycle.

In the special case \(P=0\), no side need be supplied.
If \(K\ne0\), then \(P_1\mid K\), and the products
fix both side pairs by divisors. If \(P=K=0\),
\(T_1=T_2\); the short coordinate differences
\(A=a_2-a_1\), \(D=b_2-b_1\) are again uniquely
fixed. They are nonzero because the two virtual
corners have different true row and column coordinates
and the componentwise representation of
\(2(w_1-w_2)\) also fits the short-width uniqueness
range. Then
\[
                          (2a_1+A)(2b_1+D)=-AD
\]
is a fixed nonzero difference-of-products divisor
equation. This optional no-side case requires zero
*residual* \(P\), not simply an original square flag.

For \(2h\ge10\), place the two holes so one exposed
path has at least three actual roots. Both original
axis labels attach by actual edges of that path.
One supplied side is the choice of one actual
hidden corner in its exposed neighbor's known
contact row, since its virtual opposite suffix
is now known. Consequently the labelled
fixed-square-and-scalar count in this genuinely
carry-free sector is \(O(M^\eta n^{2h-5})\).
For fixed labels with true degree cap \(\mu\),
the two exposed paths cost \(O(n^2\mu^{2h-8})\)
and the chosen actual corner costs \(O(\mu)\),
giving \(O(M^\eta n^2\mu^{2h-7})\), including
\(2h=8\) with two single-root exposed paths.
In that \(8\)-cycle no aggregate label-free bound
from just the two isolated exposed roots is asserted.

When \(BC\ll M\), closure of one whole cycle does
**not** uniquely position its two disconnected
exposed paths relative to one another. At fixed
axes the relative lift can instead require
\(O(1+M/|BC|)\) choices. The center relation in
the resonant case (3) can require the same number
of side-difference lifts. That loss cannot be
removed by the preceding carry-free uniqueness
argument. In particular the result is not directly
the missing Schur-cycle upper at ordinary \(p,q\).

## 3. A signed geometric identity

Connect each alternating pair of real corners
by the prescribed horizontal or vertical segment
in its actual digit chart. For the resulting closed
orthogonal polygon let \(\omega(u,v)\) be the
integer winding number away from its edges. With
orientation matching the displayed plus and minus
corners, the signed cubic score is exactly
\[
  \sum_{\text{corners}}\pm f(x_{ij})
      =-\oint \partial_u f(x_0+Bu+Cv)\,du
      =6BC\int_{\mathbb R^2} (x_0+Bu+Cv)\,
                                \omega(u,v)\,du\,dv .          \tag{4}
\]
For the first equality sum the literal primitive
over each horizontal side. For the second use
Green's formula (or subdivide into the finitely many
rectangular grid regions on which winding is
constant). The corresponding square score is
\(2BC\int\omega\).
On the convex hull of its true corners, the linear
physical coordinate has the same strict sign as
all the actual roots. Thus any geometrically simple
polygon has nonzero scalar cubic score. A zero-score
cycle must either have winding of both signs or
have winding identically zero; in a vertex-simple
cycle with distinct horizontal rows and vertical
columns, the latter is impossible, as a segment of
any edge away from crossings is traversed only once.
This is an exact signed condition, with no assertion
that the high trace forces a simple geometric polygon.

[Exact checks](../experiments/carry_free_cycle_rectangle_tail_checks.py)
include a generic genuine two-hole completion, a
genuine \(E=0\) completion without repeats, the
degenerate \(E=0\) line that necessarily repeats
roots, the zero-residual joint square/cubic case,
and the literal winding formula.
