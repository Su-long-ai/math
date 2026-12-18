# Two genuine factor recoveries in the marked triple

18 December 2026 UTC. **Unconditional high-overlap and small
LCM sector payments, not the S01 bound.** Use the
[true centered triple](polylog-friable-energy-centered-marked-triple.md)
and remove the [paid opposite-sign physical coincidences](polylog-friable-energy-marked-triple-crossings.md).
The three actual mark labels remain fixed throughout each
fibre count and freely averaged only at the end.

Write the literal equation in physical roots as
\[
 \sum_{i=1}^3 q_i u_i-\sum_{i=1}^3q_i v_i=0,\qquad
 (q_1,q_2,q_3)=(q,q',r).
\]
The \(u_i,v_i\) are true cofactor roots of the two actual
product stocks, of heights \(T^{1-a_1+o(1)}\) for the first
two pairs and \(T^{1-a_2+o(1)}\) for the third. Their
weights are individually \(T^{o(1)}\). Write
\(S=3-2a_1-a_2\), so each shore product is at most
\(T^{S+o(1)}\). We only claim counts after excluding any
literal opposite-sign physical coincidence, including the
true zero gap within a pair.

## 1. Recover two factors meeting at exactly one physical root

Suppose \(x,y\) are two distinct genuine factor variables,
each used at one or two slots, with supports meeting
at exactly one slot. Hold all other actual factor values
fixed. The literal equality is
\[
              Axy+Bx+Cy+D=0,\qquad A\ne0 .
\]
No independence of residue classes is assumed. Here \(A\)
is the signed physical multiplier in the unique common
slot after removing \(x,y\); \(B,C\) come from the optional
other \(x\)-slot and \(y\)-slot respectively. Thus
\[
              (Ax+C)(Ay+B)=BC-AD.
\]
If the right side vanishes, one factor on the left
vanishes. For example \(Ax+C=0\) is impossible if
\(y\) has only its common slot. With two \(y\)-slots,
multiplying by \(y\) would either cancel equal
opposite-sign physical roots, which were removed, or
require cancellation of two same-sign positive terms,
which is impossible. The other factor is symmetric.

Otherwise the polynomial-height nonzero integer
\(BC-AD\) has only \(T^{o(1)}\) signed divisors. Each such
divisor determines at most one pair \(x,y\), even if
a factor is \(1\). One factor supported on a singleton
or a pair can likewise be recovered linearly, by the
same nonvanishing check. Working in dyadic size boxes
makes the choice of which factor variables to omit
depend only on the box. There are a fixed number of
variables and only \(T^{o(1)}\) boxes. All remaining
factor menus are literal smooth integers, each costing
its actual height to the \(1/3\) power, times \(T^{o(1)}\).
No estimate on equidistribution modulo the actual
coefficient \(A\) is required.

## 2. Large genuine overlap of the two cofactor shore products

Let \(P=\prod_i u_i\), \(Q=\prod_i v_i\),
\(G=\gcd(P,Q)\). Distribute each common prime exponent
between the three plus slots and the three minus slots
by any genuine integral transportation. This gives
nine genuine edge factors \(g_{ij}\), one per opposite
pair, of product \(G\), and at most six actual private
remainders. The complete menu product is exactly
\(PQ/G\); the factors do not have to be pairwise coprime.
One can use a deterministic allocation or count all
representations as an upper bound.

If \(G\ge T^\gamma\), choose a heaviest row of this
valuation transportation. The two largest edge factors
in that row have product at least \(G^{2/9}\), since
the row has at least a third of the total log mass.
They meet in exactly its one plus slot. The preceding
factor recovery yields the uniform fixed-mark count
\[
       T^{(2S-11\gamma/9)/3+o(1)}.
\]
It remains the same after normalized averaging over the
original \(q,q',r\). At \(a_1=.23,a_2=.06\), \(S=2.48\),
against the limiting cubic budget \(T^{.82}\) this pays
every fixed \(\gamma>22.5/11=2.04545\ldots\), with strict
slack. If \(P=Q\), use the true product height
\(P=T^{s+o(1)}\) itself (possibly much smaller than the
maximum). The menu product is then \(P\) and the same
two-edge recovery gives \(T^{7s/27+o(1)}\), at most
\(T^{7S/27+o(1)}=T^{.642963\ldots+o(1)}\).
Thus equality of the true cofactor products is actually
paid even after the earlier true physical coincidences
have been excluded.

## 3. A low-LCM sector not restricted to opposite overlap

Write
\[
 H=\operatorname{lcm}(u_1,u_2,u_3,v_1,v_2,v_3)
       =T^{\ell+o(1)} .
\]
For each actual prime \(p\) and integer valuation level
from \(1\) through the largest valuation among the
six roots, place one \(p\) in the factor \(g_J\) indexed
by the exact nonempty set \(J\) of slots at least that
level. Thus the products of the factors are exactly
\[
           \prod_Jg_J=H,\qquad
           \prod_Jg_J^{|J|}=PQ .
\]
Factors equal to \(1\) are allowed, and there are only
\(2^6-1\) possible support sets. The estimate counts
menus of these real smooth factors, not all valuation
patterns of an unrestricted integer. One dyadic box
per subset therefore gives only \(T^{o(1)}\) boxes.

Let \(x_i=\log_T g_{\{i\}}\), \(y_{ij}=\log_Tg_{\{i,j\}}\),
and \(U\) the largest log mass removable by choosing one
such factor or two distinct such factors meeting at a
slot. Any such choice is justified by §1. Put
\(X=\sum_i x_i,\ Y=\sum_{i<j} y_{ij}\).
There are 30 node-edge incidences and 60 unordered
adjacent edge pairs. Summing the relevant inequalities
gives
\[
       5X+2Y\le30U,\qquad 8Y\le60U,\qquad
       2X+Y\le(27/2)U.
\]
On the other hand
\[
 3\ell-2S\le\sum_J(3-|J|)\log_Tg_J\le 2X+Y+o(1).
\]
Omit the maximal recoverable menu, using only the linear
recovery if it is a single factor. If all singleton and
pair factors are \(1\), count directly; in that case
\(3\ell\le2S+o(1)\) so the following bound still holds.
The resulting exponent is at most
\[
             \frac{\ell-U}{3}
                     \le \frac{21\ell+4S}{81}+o(1).
\]
For \(S=2.48\), this is below \(0.82\) when
\(\ell<56.50/21=2.690476\ldots\) with fixed slack.
The linear-only alternative gives
\((24\ell+2S)/81\), threshold \(2.560833\ldots\), so the
bilinear recovery is material here too.

These sectors need neither a hypothetical sparse prime
menu nor a cancellation in a sum over ordinary moduli.
They do not cover the general long triple with dispersed
prime support: in particular an LCM near the full
product of six nearly disjoint cofactor roots is far
outside these ranges. No contradiction with that actual
low-overlap allocation, or proof of S01, has been inferred.
