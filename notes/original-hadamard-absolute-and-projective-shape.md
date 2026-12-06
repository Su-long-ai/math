# The absolute nonhomogeneous and one-scale homogeneous prices of the real three resolvent coordinates

**Unrestricted scalar \(E_8\) remains OPEN.** The observables are the three actual pairings of a *single* original signed quartet, not three independently constructed matching tuples. In the nonpure cubic the three normalized abscissae read the same four absolute integer roots up to \(L=M^{o(1)}\), with **no raw root, no common lag and no dilation supplied**. For pure cubes only two abscissae read its projective shape up to \(L\); dilation really survives. There is a global eight-root consequence for true cross-shore trace packets below, not a bound on how many packets occur.

## Coordinates and payable strata

Use \(b=(x,v,-y,-u)\), \(s=\sum_i(b_i^3+\kappa b_i)\ne0\), and the three exact integers \(N_i=s-\ell(\sum b_j^2+2\kappa-m_i)\) with \(m_i=b_1b_{i+1}+b_kb_l\) in the three pairings of the [physical quartic resolvent](https://github.com/Su-long-ai/math/blob/88f62344cb6b52f57d435231d39451e4664a7b66/notes/original-same-four-root-cm-resolvent-and-multiplication.md). Let \((\ell,U,V,W)\) be the Hadamard transform of \(b\), with rows \(++++,++--,+-+-,+--+\), and put \(\alpha_i=1+N_i/s\). Direct expansion gives
\[
 16s=\ell^3+3\ell(U^2+V^2+W^2)+6UVW+16\kappa\ell,\qquad
 4(s+N_i)=\ell U_i^2+3UVW .
\]
For \(K=4s/\ell,\ z=3UVW/(4s)\) and \(a,b,c=(\alpha_1,\alpha_2,\alpha_3)\), put \(A=a+b+c,\ B=ab+ac+bc\). Then
\[
 U_i^2=K(\alpha_i-z),\quad
 \ell^2+16\kappa=K(4-3A+7z),\quad
 D(z)K=16\kappa z^2,\quad
 D(Z)=16Z^3+(4-12A)Z^2+9BZ-9abc .
\]
The last identity follows by squaring \(3UVW=zK\ell\) and substituting the previous two. In particular the \(\kappa\) term is not dropped by projecting the true inhomogeneous score to its homogeneous companion.

We discard the zero forms \(\ell UVW\), zeros or equalities in the named coordinates, and the explicitly stated discriminant/resultant failures below. Each is a bounded-degree proper algebraic condition on one true quartet after clearing \(s\). To check properness simultaneously, take \((x,v,y,u)=(1,2,3,5)\) in the pure cubic: the three abscissae \(\alpha_i-1\) are \(3/13,-9/11,-107/143\), \(\operatorname{disc}D=-142181258370048/8550986578849\), \(D(a)=279040/24167\). They also pass the pure conic tests below. Dilation of this point by a large integer approaches the same rational abscissae for each fixed \(\kappa\); hence the polynomials do not vanish identically even in a fixed nonpure case. On a dictionary of \(n\) distinct values a single proper algebraic four-root condition gives \(O(n^3)\) ordered shores (Schwartz–Zippel on the Cartesian support, signs harmless). Each opposite shore at fixed nonzero \(s\) has \(O(Ln^2)\) possibilities: fix one true chord and the score of the other is known; for a nonzero chord score its gap is a divisor and its midpoint satisfies a quadratic. If the second score is zero, exchange the chords; the nonzero score is then prescribed and the zero-score chord costs at most \(O(n)\) choices since the cubic has bounded fibres. Thus all these exceptional strata together have \(O(Ln^5)\) full octets, negligible on a fixed-power \(n^{5+\delta}\) excess at \(M\le n^C\). We do not assume algebraic genericity on small individual layers.

## Nonpure: integrality forces a true S-unit equation in degree at most six

Suppose \(\kappa\ne0\). For fixed \(a,b,c\), write \(z=P/Q\) primitive and \(D_h(P,Q)=Q^3D(P/Q)\), with the known coefficient denominators inverted. The true square
\[
 U^2=\frac{16\kappa P^2(aQ-P)}{D_h(P,Q)}
\]
is an **integer** and \(D_h\ne0\). Take the rational primes \(S\) dividing the cleared coefficient denominators, \(2\kappa\), leading coefficient, discriminant and resultant of \(D(Z)\) with \(Z^2(a-Z)\). They are supported on a nonzero polynomial-height integer. The resultant is nonzero since \(abcD(a)\ne0\). At a prime outside \(S\) the two homogeneous forms have no common projective zero, including infinity where the first leading coefficient is a unit. Coprimality of \(P,Q\) and integrality of \(U^2\) force \(D_h(P,Q)\) to be an \(S\)-unit.

In the splitting field of \(D\), degree at most six, take the places \(S'\) over \(S\) and infinity. The three distinct linear factors \(L_i=P-\theta_iQ\) are \(S'\)-integers and their product is a unit there, so each is an \(S'\)-unit. Also every difference \(\theta_i-\theta_j\) is an \(S'\)-unit by the discriminant. The identity
\[
 \frac{(\theta_2-\theta_3)L_1}{(\theta_1-\theta_3)L_2}
 +\frac{(\theta_1-\theta_2)L_3}{(\theta_1-\theta_3)L_2}=1
\]
is a genuine unit equation. Its first coordinate determines \(z\) by a nonconstant Möbius map; no class principalization or bound on the field discriminant's class number is assumed. The \(S'\)-unit pair group has rank \(O(1+|S|)\) by the unit theorem. [Beukers–Schlickewei, *The equation x+y=1 in finitely generated groups*, Theorem 1.1](https://webspace.science.uu.nl/~beuke106/s-units.pdf) gives at most \(2^{8r+8}\) solutions in a group of rank \(r\). Here \(|S|=O(\log M/\log\log M)\) uniformly for all polynomial-height realized abscissae. Consequently there are \(L\) possible \(z\)'s. Each \(z\) now determines \(K\) absolutely; the displayed square coordinates read the four Hadamard entries with at most 16 sign choices. Invert the linear transform. This reads **absolute** physical roots, not just primitive shapes.

## Pure: even two pairings price the projective quartet

If \(\kappa=0\), all three abscissae determine \(z\) in at most three ways by \(D(z)=0\), then at most constantly many projective shapes. More strongly, only two, \(a,b\), suffice up to \(L\) shapes. Put \(d=a-b,\ A_1=4-3a+b,\ B_1=-4-a+3b\), \(p=U/V,\ t=p^2\). Subtracting the two true expressions \(4(s+N_i)\) gives
\[
 \frac W\ell=\frac{bt-a}{3dp},\qquad
 (\ell/U)^2 Q(t)=3d(A_1t+B_1),\quad Q(t)=(bt-a)^2+3d^2t .
\]
For the second identity use the true cubic score in the first display, rather than free midpoint variables. Thus \(t\), with \(Y=(\ell/U)Q(t)\), is on
\[
 Y^2=3d(A_1t+B_1)Q(t).
\]
This cubic has a rational nontrivial two-torsion point at \(t=-B_1/A_1,\ Y=0\) and the infinity origin. Work off \(ab d A_1B_1(3a-b)(a-3b)(3ab-3a-3b+4)=0\): the quadratic discriminant is \(3d^2(3a-b)(a-3b)\), and \(A_1^2 Q(-B_1/A_1)=16d^2(3ab-3a-3b+4)\). Everything, including actual rational coordinates, has polynomial height. Multiplying \(t,Y\) by the cubic's leading coefficient makes the model monic and preserves polynomial height. [Naccarato, *Counting rational points on elliptic curves with a rational 2-torsion point*, Theorem 1.1](https://arxiv.org/pdf/2105.04032) with a polynomially enlarged height threshold bounds the possible \((t,Y)\) by \(L\), uniformly in \(a,b\). Read \(p=\pm\sqrt t,\ \ell/U=Y/Q(t),\ W/\ell\), then invert the Hadamard transform projectively. A nonzero true raw root fixes the remaining scale. This does **not** claim two abscissae suffice projectively for a nonpure cubic.

## Global consequence on genuine matched eight-root rows

For each corresponding pairing in two real shores \(E,F\) at the common \(s\), consider their actual [Abel trace](https://github.com/Su-long-ai/math/blob/ae600fc0f8207bda036c2d79201d4d06122a9c36/notes/support-cm-abel-trace-price.md),
\[
 \mathcal T_i=2(X_i+X_i')(X_iX_i'-1)/(X_i-X_i')^2,\qquad X_i=N_{E,i}/s,\ X_i'=N_{F,i}/s .
\]
A given ordinary rational \(\mathcal T_i\) supplies \(L\) possibilities for the ordered pair \((X_i,X_i')\) by the cited true elliptic trace receiver. For a zero denominator or an exceptional trace \(0,\pm1\), a fixed upper shore gives a specified \(X_i'\) in at most two ways; at that known \(s\), \(N_{F,i}\) reads the lower true roots in \(L\) choices by the split identities of the physical pairing, away from the already removed single-quartet exceptional strata. This costs \(O(Ln^4)\) per pairing, with the same original weights.

* For the **pure cubic**, a named pair \((\mathcal T_1,\mathcal T_2)\) reads both projective quartets in \(L\) ways. Naming one nonzero physical raw entry fixes the upper scale and thus \(s\); the other projective quartet has at most one rational scale at that same nonzero cubic score. Hence a fixed **pair of physical traces** costs \(Ln\) full generic matched octets. The surviving common dilation is a true symmetry of the pure target and all these traces.
* For every fixed **nonpure cubic**, a named triple \((\mathcal T_1,\mathcal T_2,\mathcal T_3)\) costs only \(L\) full generic matched octets, with no early roots or lag whatsoever. Apply the independent absolute receivers on the same raw data on both sides and retain the true score match. No rational point hypothesis for a generic genus-two Jacobian or a homogeneous-to-nonhomogeneous transfer is used.

Consequently in fixed-power excess the respective globally attainable packets must number at least \(n^{4+\delta}/L\) and \(n^{5+\delta}/L\). These are **necessary dispersion**, not matching uppers. The two/three trace coordinates are different true recuts, not repeated independent prime discounts or a demonstrated short menu. The full scalar theorem is not claimed.

[Exact regression](https://github.com/Su-long-ai/math/blob/67d378b808e9049fdccb79f69639d404071c092a/experiments/original-hadamard-internal-shape.py) tests 38,080 good original four-root shores over four fixed cubics, 9,480 pure dilation checks, and 10,496 actual eight-distinct equal-score cross-shore incidences. The numeric checks are not an asymptotic excess example.