# True cube phases can give a negative vertex-simple square trace

This is a pointwise obstruction in the large-cell regime of the
[actual-edge square inverse](edge-colored-crt-squares-beyond-small-moduli.md),
not a counterexample to an integrated inverse or an extremal moment
statement. It shows why the edge-color error \(O(\sum_v d_v^2)\)
cannot also remove repeated **residue vertices**.

Fix \(1/3<a<2/5\), take distinct odd primes \(p<q\asymp p\) tending
to infinity, and put \(D=\lfloor p^{1/a-2}\rfloor\), \(n=Dpq\),
\(M=n^2\). Thus \(p,q\asymp n^a\) and \(pq>M^{1/3}\) by a fixed
power. Begin with the ideal \(p\) by \(q\) complex matrix
\[
 U^0_{rs}=D\,e_q(s^2+rs+4^{-1}r^2),
 \qquad 0\le r<p,\quad 0\le s<q.
\]
Here \(e_q(u)=e^{2\pi i u/q}\), and \(4^{-1}\) denotes the
inverse modulo \(q\). Its rows are orthogonal, by summing the
nonconstant linear character given by the difference of any two
row phases. Its row sums all equal the same quadratic Gauss
sum times \(D\): complete the square in \(s\). That Gauss sum
has modulus \(\sqrt q\), as follows by substituting \(s-s'\) and
\(s+s'\) in its squared modulus. Hence
\[
 U^0(U^0)^*=qD^2 I_p,\qquad
 \left|\sum_{r,s}U^0_{rs}\right|=Dp\sqrt q .
\]

For a general rectangular \(U\) let
\(H=\left(\begin{smallmatrix}0&U\\U^*&0\end{smallmatrix}\right)\).
Its chronological four-vertex-distinct trace is exactly
\[
 I_4(H)=\operatorname{tr}H^4
        -2\sum_v((H^2)_{vv})^2+\sum_{u,v}|H_{uv}|^4 .
\]
Indeed the only possible repeated vertices are the two
opposite-position equalities; their intersection gives the last
term. Consequently the ideal matrix gives
\[
 I_4(H^0)
    =2pq^2D^4-2(pq^2+qp^2)D^4+2pqD^4
    =-2pq(p-1)D^4.                                    \tag{1}
\]

## Realization by actual pure cubes

Take a third prime \(\ell\equiv2\bmod3\) of size \(n^\gamma\)
with a fixed \(a<\gamma<1\), distinct from \(p,q\), and take the
single real phase \(\alpha=1/\ell\). Such a choice for all
sufficiently large \(n\) follows from the prime number theorem
in the fixed progression \(2\bmod 3\).
For every \((r,s)\), round the desired ideal phase to the nearest
\(\ell\)-th root of unity \(e_\ell(m_{rs})\). Cubing permutes
\(\mathbb F_\ell\), so choose \(u_{rs}\) with
\(u_{rs}^3=m_{rs}\bmod\ell\).
Put \(D\) actual roots \(x\in[M/2,M]\) in the CRT class
\[
 x\equiv r\bmod p,\qquad x\equiv s\bmod q,\qquad
 x\equiv u_{rs}\bmod\ell.
\]
There is room in every class, since \(M/(2pq\ell)\gg D\);
the actual roots are all distinct and the resulting set \(A\)
has cardinality \(n\) and occupies the critical physical scale.
At the displayed phase its true cube matrix has entries
\(U_{rs}=D e_\ell(m_{rs})\), so
\[
 \max_{r,s}|U_{rs}-U^0_{rs}|\ll D/\ell,\qquad
 |F_A(\alpha)|=(1+o(1))Dp\sqrt q .
\]
The change in the four-vertex-distinct trace is at most
\(O(p^2q^2D^4/\ell)\) by telescoping each four-edge product.
It is \(o(pq(p-1)D^4)\) since \(q/\ell=o(1)\) and \(p\asymp q\).
Thus (1) persists with a relative \(o(1)\) error for genuine
cubic phases on true actual roots. Every CRT cell has population
exactly \(D\); the actual row and column degrees are \(qD\)
and \(pD\).

In particular \(|F_A(\alpha)|\asymp n^{1-a/2}\),
and \(|F_A(\alpha)|^4/(pq)^2\asymp D^4p^2\asymp n^{4-6a}\),
which exceeds \(\sum_v d_v^2\asymp n^{2-a}\) for \(a<2/5\).
Nevertheless the vertex-simple trace is negative of order
\(n^{4-5a}\), also larger in magnitude than that degree-square
budget. A pointwise lower as in the actual-edge argument cannot
hold for the vertex-simple trace from the scalar magnitude and
population estimates alone.

This constructs \(A\) for one selected pair and one phase. It
does not show \(T_8(A)\ge n^{5+\delta}\), cannot replace exact
orthogonality by a pointwise comparison, and leaves open an
integrated estimate exploiting the same actual set over many
primes. The [finite check](../experiments/true_phase_vertex_square_obstruction.py)
tests the trace identity and its true CRT realization.
