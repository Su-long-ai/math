# True positive, same-sign source obstruction to an automatic native first-score menu

**Status.** A polynomial-height, positive integer, genuine fifth-scale family with one fixed four-root **globally same-sign** source and linearly many actual choices of the old paired score read at the same prime, even after matching a nonzero true swap-gap reading. No positive proportion of the whole eighth moment is claimed, no critical-height \(M\asymp n^2\) is claimed, and this does not contradict a source-menu theorem specifically about a hypothetical excess. The earlier [mixed-source and finite-field examples](original-true-swap-gap-adaptive-curve-and-double-read.md) do not imply this variant.

Work with \(f(x)=x^3\). Use two rows \(X,Y\), oriented so each source shore is their positive shore. Thus the true global equality is \(v_X+v_Y=0\). The genuine old first-chord score and the swap-gap of either row are denoted
\[
 t_{\rm old}=P_1^3-Q_1^3,\qquad
 r=3(P_1-P_2)(Q_1-Q_2)(P_1+P_2-Q_1-Q_2).
\]
The two native match requirements are \(t_{{\rm old},X}+t_{{\rm old},Y}\equiv0\) and \(r_X+r_Y\equiv0\pmod p\). This is the convention obtained from the ordinary equal-score two-row match by flipping the second true row.

## Two exact polynomial identities

For rational \(U,V,z\) write \(\mathcal X(U,V;z)\) for the [four polynomials of Choudhry, identity (1)](https://math.colgate.edu/~integers/y26/y26.pdf):
\[
 \left(
 D+4Vz+V,\quad D+4Vz-U+2V,\quad
 -D+(U-3V)z+U,\quad -D-(U+5V)z+U-2V
 \right),\qquad D=2(U+V)z^2 .                               \tag{1}
\]
Their cubes sum to \(U^3+V^3\). At \((U,V,z)=(63,42,-1/10)\), the four values are \(27.3,6.3,67.2,4.2\), all positive and distinct, so this persists in a fixed open neighborhood. If \(U\equiv -V\pmod p\), the reduction of (1) is
\[
 (q,\ q+2V,\ -q,\ -q-2V),\qquad q=4Vz+V.                    \tag{2}
\]

Let \(p\equiv1\bmod3\) be a sufficiently large prime, and \(\zeta\ne1\) a cube root of unity in \(\mathbb F_p\). We need rational \(U,V,C,E\) near \(63,42,63,42\), with equal exact pair sums of cubes and reductions
\[
 (U,V;C,E)\equiv \omega(-1,1;-2\zeta^2,2\zeta)\pmod p,
 \qquad \omega\ne0 .                                       \tag{3}
\]
For this take [Elkies' homogeneous cubic parametrization](https://people.math.harvard.edu/~elkies/4cubes.html) of the four-cube zero surface, with real parameters close to \((-1,-3,2)\) and residues \((1,2\zeta,2\zeta^2)\). Direct substitution in the displayed parametrization gives outputs \(21(3,2,-3,-2)\) at the real center and \(9(-1,1,2\zeta^2,-2\zeta)\) at the residues. Take its four rational outputs to be \(U,V,-C,-E\). Use a common parameter denominator \(L_p=p^4+1\equiv1\bmod p\): in each coordinate the numerator can be chosen in its required residue within \(p\) of the real-center numerator. The outputs have denominator dividing \(L_p^3\), are arbitrarily close to the stated real center as \(p\) grows, and satisfy (3) with \(\omega=9\). Their exact equality is \(U^3+V^3=C^3+E^3\).

## Literal source and target octets

Use a source argument \(z_0\equiv0\bmod p\), near \(-1/10\), with denominator \(L_p\), and let \(p_1,p_2,p_3,p_4=\mathcal X(C,E;z_0)\). Use the two fixed literal source shores \((p_2,p_1)\) and \((p_4,p_3)\). In reduction, put \(B=E\), \(A=(\zeta+2)B\); they are
\[
 (A,B),\qquad (-A,-\zeta B).                                \tag{4}
\]
Choose \(p\) distinct rational target arguments \(z_j\) with denominator \(L_p\), consecutive numerators close to \(-L_p/10\). They stay in the same positive neighborhood and cover every residue modulo \(p\). Let \(x_1,x_2,x_3,x_4=\mathcal X(U,V;z_j)\), and the true target shores be \((x_1,x_4)\), \((x_3,x_2)\). By (2) their modular forms are
\[
 (q,-q-2V),\qquad(-q,q+2V),                                \tag{5}
\]
where \(q=4Vz_j+V\) traverses the field. Identity (1) on both sides and (3) give exact equality of the sums of the four **positive** source and target cubes. Identity (5) makes the old chord scores negatives of each other modulo \(p\), because the first sources are \(A,-A\) and first targets \(q,-q\). The old first read on \(X\) takes \(\gg p\) values, being \(A^3-q^3\).

For the swap-gap, write \(\ell_X,\ell_Y\) for the two source differences and \(m_X,m_Y,u_X,u_Y\) for the target gaps and raw shore-sum differences as in the decoder note. Equations (3)–(5) yield
\[
 \ell_X=(1+\zeta)B,\quad \ell_Y=-2B,\quad
 m_X=2(q+V),\quad m_Y=-m_X,\quad
 u_X=2B,\quad u_Y=-(1+\zeta)B.
\]
Thus \(\ell_Xu_X=\ell_Yu_Y\), so \(r_X+r_Y=0\bmod p\), and \(r_X\ne0\) except when \(q=-V\). Nor can the known source pairs lie in the exceptional affine common-line relation of the two-anchor decoder. In the pure cubic case it would have to be multiplication by \(k\) with \(k^3=-1\); the first source \(A\mapsto-A\), \(A\ne0\), forces \(k=-1\), which does not take \(B\) to \(-\zeta B\).

The four source roots are positive and pairwise distinct by the real neighborhood in (1). In every target the four values lie in four disjoint neighborhoods of the same respective real centers; hence they also are positive and pairwise distinct. Each individual target polynomial is nonconstant, so equality with one of the fixed sources excludes at most two \(z_j\)'s. Altogether all but \(O(1)\) target words are proper. Scaling all roots by \(L_p^5\) gives actual positive integers of height \(p^{O(1)}\). This scale is a \(p\)-unit, so every congruence and every nonzero guard above remains true. The target list contains \(\asymp p\) distinct integers, since one nonconstant quadratic takes any one value at most twice.

## Fifth scale and limits

Let the actual alphabet contain these sources and target roots, and, to guarantee the full fifth-scale lower bound without attributing it to the tiny special stock, also the ordinary interval \([1,p]\). Then \(n\asymp p\) and \(T_8\ge c p^5\) from the interval. The full moment is \(p^{5+o(1)}\): in each target coordinate the scaled root is an integer quadratic in the index \(j\), so its actual score is an integer polynomial of degree six and polynomial height. The univariate [Hughes–Wooley eighth-moment proof](https://www.math.purdue.edu/~twooley/publ/20210304kdv.pdf), §4, gives \(p^{5+o(1)}\) at these heights; its divisor estimates are uniform once the degree and a power bound on the polynomial values are fixed. One may see this directly by fixing a raw first-moment zero subequation by Fourier positivity. In the resulting four-index mixed score fibre at nonzero score \(v\), the product of the two index shifts divides \(v\), and once those shifts are fixed, the nonzero second difference is a nonconstant polynomial of degree four in the remaining translation. At score zero, the two fixed shifts range over \(O(p^2)\) pairs and each nonzero pair leaves \(O(1)\) translations; the zero-shift cases also cost \(O(p^2)\). The scalar fourth moment uses the binary divisor bound, and the Fourier positivity loses a factor \(O(p)\) for the range of the first moment. This is exactly the uniform polynomial-height input needed here. Minkowski over the four quadratic index families, the fixed sources and the interval yields the full upper bound. If some roots overlap between families, assign each root to one occurrence before using the moment bound.

Consequently no subpower menu can hold as a universal **pointwise** consequence of the actual four same-sign source roots, the native prime, genuine integer score conservation, properness, and these two modular read matches. The exhibited family carries only \(O(p)\) specified words from this fixed source and does not preclude a proof that an excess stock is concentratable on a small early menu for a different reason.

## Fixed auxiliary raw edges and unique literal lifts

The same obstruction can retain one **fixed early auxiliary raw residue edge per vertex**, and every vertex can then lift uniquely using its auxiliary prime together with the native \(p\). In particular the large menu of the common \(t_{\rm old}\) here is not caused by having chosen a different integer from a nonunique residue class for a fixed \(p\)-target.

Choose four distinct auxiliary primes \(q_1,\dots,q_4\asymp p^{1/2}\), different from \(p\) and avoiding divisors of the four values and of the six differences among the real-center values \(27.3,6.3,67.2,4.2\) (clear denominator ten when testing this). Write \(R=\prod_i q_i\), and replace the common denominator above by \(L=(pR)^4+1\). In addition to the old native residue conditions, use CRT to prescribe the Elkies input residues \((-1,-3,2)\) modulo every \(q_i\), and prescribe \(z_0\equiv-1/10\pmod R\). Numerators meeting these congruences can be chosen within \(pR\) of the real-center numerators; all continuity bounds are unchanged. For target arguments, choose one nearby numerator \(J_0\), and use \(z_j=(J_0+Rj)/L\) for \(0\le j<p\), with \(J_0\equiv-1/10\pmod R\). The native residues still traverse the field and the auxiliary residues are fixed. Scaling by \(L^5\equiv1\pmod{pR}\) preserves all read values.

At every \(q_i\) the two base pairs are both congruent to \((63,42)\), and both arguments are \(-1/10\). Hence source and target roots in the same coordinate **channel** of (1) agree modulo \(q_i\); the other three channels are distinct modulo \(q_i\). Prescribe the true \(q_i\) raw edge between the known source in channel \(i\) and the target in that channel, using the same four prime labels for all words. Within each channel its target root modulo \(p\) is a bijective linear function of \(z_j\bmod p\), by (2). Delete from the alphabet the entire \(O(1)\) exceptional records in which some target's native residue equals its own channel's source residue or equals zero, as well as the \(O(1)\) improper words. Each source itself has nonzero native residue. The only extra support for the fifth-scale lower bound can now be the dense scaled ray \(p[1,p]\) instead of \([1,p]\); it has all native residues zero and does not interfere. By injectivity within channel modulo \(p\) and separation of channels modulo \(q_i\), every source and every retained target is the unique actual root in the alphabet with its prescribed residue modulo \(p q_i\). The number of distinct true old read values remains \(\gg p\).

These four edges are physical and their prime labels are fixed before the targets. They are not a claim of the **eight** independent auxiliary edge witnesses of the full two-cycle sampler, and do not give a large signed or excess share of that sampler's ledger.
