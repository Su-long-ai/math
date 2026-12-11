# A fifth-scale receiver for very close exact rational companions even when both matched gaps change

This extends [the fixed-chord common host obstruction](../checkpoints/original-absolute-price-for-any-common-rational-fixed-chord-host.md) in a different, explicitly restricted direction. The nearby companion may change **both** matched raw differences, need not lie in any common host, and may choose its own denominator after the real vertex is read. The hypothesis is an actual simultaneous small numerator condition, not ordinary archimedean closeness alone. No general bound for all exact near-rational companions or all scalar octets is claimed.

Fix \(f(x)=a x^3+b x^2+d x+e\in\mathbb Z[x]\), \(a\ne0\), actual \(A\subset[-M,M]\cap\mathbb Z\), \(n=|A|\), and \(L=M^{o(1)}\). For a proper genuine balanced four-root vertex \(x=(x_1,\ldots,x_4)\) with signs \(\epsilon_i\in\{+1,-1\}\), two of each, suppose a different rational vertex
\[
                              x_i'=x_i+u_i/D
\]
has exactly the same signed cubic gap. Here \(D>0,\ u\in\mathbb Z^4\setminus\{0\}\), \(\max_i|u_i|\le H\); \(D\) need not be the reduced common denominator, may vary by vertex, and can be chosen after the rest of the original data. Assume
\[
                            D>C_f(MH^2+H^3) .                    \tag{1}
\]
At most \(\ll L H^2n^2\) such original vertices occur, summed over all their exact gap levels. Consequently all original octets with one such vertex cost
\[
            \ll L H^2 n^2\min(Q,Ln^2),                          \tag{2}
\]
where \(Q\) may be any supplied maximum partner count at the actual gaps. For \(H\le n^{1/2}\) this gives the unrestricted fifth scale on this substock. On a natural dyad \(Q\lesssim Ln^{1+\delta}\), \(H\le n^{1-\varepsilon}\) already gives a power-small part of a putative \(T\gg n^{5+\delta}/L\). No fixed chord step was used. At polynomial \(H\) the divisor loss is \(L\) as usual; if no height bound on \(H\) is imposed, replace it in the direction count by its own subpower factor.

## 1. Exact three-digit lifting is forced by the small numerator

Exact Taylor expansion, multiplied by \(D^3\), is the integer equation
\[
 D^2\sum_i\epsilon_i f'(x_i)u_i
 +D\sum_i\epsilon_i(3a x_i+b)u_i^2
 +a\sum_i\epsilon_i u_i^3=0 .
\]
Reduction modulo \(D\) followed by \(|a\sum \epsilon_i u_i^3|\le4|a|H^3<D\) gives an exact zero at the third term. Divide by \(D\), reduce again, and use \(|\sum\epsilon_i(3a x_i+b)u_i^2|\ll_f MH^2<D\). Now all three coefficients are zero separately. In particular the entire rational affine line \(x+t u\) conserves the old true signed cubic gap; the apparent single close rational move is not a genuinely nonlinear perturbation under (1).

The pure two-versus-two equation \(\sum\epsilon_i u_i^3=0\) has \(L H^2\) possible integer directions with \(|u_i|\le H\) by the ordinary binary divisor count (nonzero sum-of-two-cubes fibres cost \(L\), and the zero two-cube-sum fibre costs \(O(H)\)). No artificial numbering of \(\Delta\) readings is involved.

## 2. Original raw count per direction

A surviving direction has at least three nonzero coordinates. Support one cannot satisfy the pure cubic equation. In support two with opposite signs that equation forces \(u_i=u_j\), and the linear-in-\(x\) second Taylor coefficient then forces \(x_i=x_j\), excluded by actual privacy. With the same signs it forces \(u_i=-u_j\); the same second coefficient makes \(3a(x_i+x_j)+2b=0\), the excluded actual centered same-shore binary pair. (Support three is in fact impossible by exponent-three Fermat, but is not needed.) These exceptional conditions can be removed by the usual scalar fifth-scale properness ledger rather than claimed absent for all raw inputs.

For each remaining fixed \(u\), the second coefficient is one nontrivial affine linear equation in the four actual raw roots. Eliminate one variable with nonzero coefficient. The first coefficient, a quadratic in the original four raw positions, does not vanish identically on this affine plane: its quadratic part is diagonal of rank at least three, whereas a degree-two polynomial divisible by a nonconstant affine linear form has leading quadratic part of rank at most two (product of two linear forms). Thus after elimination a nonzero polynomial of degree at most two remains in three genuine raw positions. Its zero count on \(A^3\) is \(O(n^2)\) by finite grid slicing/Schwartz–Zippel, and the fourth root is already determined. Summing the allowed directions proves the vertex count. A partner at its exact old gap costs at most \(Ln^2\) by the original scalar fourth-moment bound (or the actual supplied cap \(Q\)), proving (2).

For perspective, with \(B\) a fixed rational host and a specified vertex's denominator \(D\), (1) is roughly stronger than displacement \( (MD)^{-1/2}\) and \(D^{-2/3}\): it requires all numerator displacements small enough to suppress exact carries, not just all real moves tiny. For \(D\) a varying local lcm of four rational labels, those numerator displacements can be arbitrarily larger than the bounds needed here. Thus the known nonlinear conic deformations are not contradicted, and the general arbitrary-gap, small-host obstruction remains open. This covers a distinct region where fixed raw gaps need not be invariant even modulo the actual shift lattice.
