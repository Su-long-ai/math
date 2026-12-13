# A true cubic pointwise obstruction for fixed native rectangles

This is an obstruction to a *pointwise* character-matrix proof. It is not an excess family for the scalar eighth moment, nor a statement about the true real-displacement integral \(H(d)\).

Fix \(0<\delta<1/2\), set \(m=2^k\) and \(n=m^2\), and choose two different primes \(p,q\asymp m\), each larger than \(m\). There are actual roots \(A\subset[1,Cn^2]\) with \(n\) distinct entries and exactly one root in every cell of an \(m\times m\) grid of nonzero raw residues modulo \(p,q\), and a real \(\theta\), for which
\[
 |F(\theta)|=(1+o(1))n^{3/4+\delta/4},\qquad
 R_{\rm prop}(\theta)=-(1+o(1))n^{3/2}.
\]
Here \(F(\theta)=\sum_{x\in A}e(\theta x^3)\), and \(R_{\rm prop}\) is the sum of the genuine alternating phase products over the four distinct corners of every ordered nondegenerate grid rectangle. Thus there is no pointwise positive proper-rectangle lower from just this amplitude and perfect raw CRT occupancy, even on an actual cubic set at critical polynomial height.

## A unit-phase target matrix

Let \(J=\mathbf1\mathbf1^t\) and \(H\) be the symmetric Sylvester Hadamard matrix of order \(m\), so \(HH^t=mI\) and \(H\mathbf1=m e_1\). Put
\(Z_0=aJ+i\sqrt{1-a^2}H\), \(a=m^{-(1-\delta)/2}\); every entry is a unit phase. Its total is \(a m^2+O(m)\). With the Frobenius norm,
\[
 \|Z_0Z_0^*\|_F^2
 =a^4m^4+(1-a^2)^2m^3+
       2a^2(1-a^2)m^3+2a^2(1-a^2)m^2(m-1)
 =(1+o(1))m^3 .
\]
The mixed skew term in \(Z_0 Z_0^*\) uses \(HJ-JH=m(e_1\mathbf1^t-\mathbf1e_1^t)\) and is orthogonal in the real Frobenius inner product to both real terms. The first term is \(o(m^3)\) because \(\delta<1/2\). For any full unit-entry \(m\times m\) matrix, the repeated-row or repeated-column terms in \(\operatorname{tr}(ZZ^*)^2\) total \(2m^3-m^2\), independently of phase. Hence the target proper signed trace is negative of order \(m^3\).

## Realize that target with literal integer cubes

Let \(D=pq\) and choose \(m\) nonzero residues on each axis. In each of the resulting cells take its representative \(u\in[1,D]\), coprime to \(D\), and the \(n\) candidates \(u+Dt\) with \(n\le t<2n\). All roots have size \(\asymp n^2\). The target phase in that cell defines an arc of length \(\epsilon=n^{-1/3}\). For uniform real \(\theta\), the hit count \(N_u(\theta)\) for its \(n\) literal cube phases has mean \(n\epsilon\).

For two distinct candidates \(x,y\) in one cell, \(\gcd(x,y)\mid(t_x-t_y)\), since both are units modulo \(D\). Thus \(x^3/\gcd(x^3,y^3)\) and \(y^3/\gcd(x^3,y^3)\) are both \(\gg n^3\). In the covariance of the two arc indicators only paired Fourier indices of the form \(h y^3/\gcd(x^3,y^3)\), \(-h x^3/\gcd(x^3,y^3)\) occur. The nonzero coefficients of an arc indicator are \(O(1/|k|)\); the resulting absolutely summable covariance is \(O(n^{-6})\). This identity follows either by an \(L^2\) Fourier approximation or direct torus orthogonality. Consequently
\[
 \operatorname{Var} N_u\ll n\epsilon+n^{-4},\qquad
 {\mathbb P}(N_u=0)\ll (n\epsilon)^{-1}.
\]
No independence of different cells is needed. Averaging over one common \(\theta\), choose a value with \(O(\epsilon^{-1})\) failed cells in all. Select one literal root per cell at that same \(\theta\), with phase in the target arc when possible and arbitrary otherwise. The resulting matrix \(Z\) has
\[
   \|Z-Z_0\|_F\ll \epsilon\sqrt n+\epsilon^{-1/2}=O(n^{1/6}),
   \qquad
   \left|\sum_{r,s}(Z-Z_0)_{rs}\right|\ll n\epsilon+\epsilon^{-1}=O(n^{2/3}).
\]
The Schatten-four perturbation is bounded by this Frobenius error, hence is \(o(n^{3/8})\). It follows that \(\operatorname{tr}(ZZ^*)^2=(1+o(1))n^{3/2}\), and subtracting the exact repeated-row/column constant gives the asserted proper trace. The total-phase error is \(o(n^{3/4+\delta/4})\). All grid entries correspond to actual integer roots, and no stress-test labels have replaced those roots.

The construction chooses \(A\) after choosing a single angle. It does not give a fifth-scale or super-fifth true moment, nor ensure a particularly favorable angular measure. Averaged signed receivers that use the common real \(d\), instead of a pointwise matrix inequality, are not excluded.
