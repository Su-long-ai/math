# Planted genuine high cubic roots in a comparable-stride Fourier-flat box

This complements the [generic full-box Fourier obstruction](https://github.com/Su-long-ai/math/blob/4f31716f6b5c9956f4665ec9943b16a083a56ccb/notes/support-generic-score-gaps-no-local-ap-mass.md). A single true integer box is simultaneously flat as an ambient probability at **every** modulus and contains polynomially many actual high cubic roots at one specified translate. The two populations can behave oppositely on the same actual composite modulus. This is not a construction of \(n\) cubic scores in volume \(n^2\).

## 1. Statement and scales

Fix \(0<\alpha<2\). Choose \(r\asymp\sqrt{\log n}\), an integer \(L\to\infty\) with \(V=L^r=n^{2+o(1)}\), and split the positions into \(r_0+r_1=r\) such that
\[
 V_0=L^{r_0}=n^{2-\alpha+o(1)},\qquad V_1=L^{r_1}=n^{\alpha+o(1)}.
\]
There is a proper translate \(P=c+\sum_{i=1}^r w_i[0,L)\) of this volume, with **all** \(w_i\) in an interval \([J,2J)\), \(J\asymp M^3/(rL)\), \(M=\lfloor n^2\rfloor\), and \(P\subset[1,M^3]\). It has an actual pure-cubic root set \(\mathcal A=\{1\le y\le M:y^3\in P\}\) of cardinality
\[
 m=|\mathcal A|=V_0^{1/3}n^{o(1)}=n^{(2-\alpha)/3+o(1)},
 \qquad m/n=n^{-(1+\alpha)/3+o(1)}.                             \tag{1}
\]
These are all the actual positive cubics of this **specific** translate, not merely spotted fixtures. Every \(y\in\mathcal A\) lies at height \(\asymp M\) and has the form \(d x\) for one prime \(d\), where the entire parameter population \(x\) lies in an actual interval of length \(H=m n^{o(1)}\).

The ambient probability is uniform on the \(V\) genuine integer scores. With any specified fixed \(\epsilon>0\), simultaneously for every positive integer \(q\) and any late \(K\)-element set of residues, its captured mass is
\[
                \ll_\epsilon n^\epsilon K/\min(q,V_1).       \tag{2}
\]
For comparison the actual cube probability is uniform on the \(m\) real roots, read by their actual cubics. Put
\[
                     q'=q/(q,d^3).
\]
For **every** positive integer \(q\), its mass on any \(K\) late residue classes is
\[
       \ll n^{o(1)}\left((K+1)/m+(K/q')^{1/3}\right),          \tag{3}
\]
and when \(q'\) is squarefree the stronger \(n^{o(1)}(K/m+K/q')\) holds. In particular a power-smaller palette than \(\min(m,q')\) cannot capture a fixed fraction. But at the genuine prime \(q=d\), and at \(d^2,d^3\), the **entire** cubic stock lies in residue zero, whereas the ambient box is exactly uniform on \(V_1\) different residues, each with \(V_0\) actual integer scores. Their total variation distance on each of those moduli is exactly \(1-1/V_1\). Thus a small full-box marginal test is not a small conditional marginal on the genuine cubes. Equations (2) and (3) intentionally have different scales.

## 2. Plant the roots without changing generator scale

Choose a small absolute \(\zeta>0\), and by Bertrand's theorem a prime \(d\asymp\zeta (M^3/(rL V_0))^{1/3}\), with factor at most two in the upper comparison. Set \(J=2d^3 V_0\). The first block has the fixed generators
\[
                  w_{i+1}=J+d^3 L^i,\qquad 0\le i<r_0.
\]
The second block will be selected independently in \([J,2J)\). All generators now have comparable real scale; the small radix information is carried *on top of the same large stride*. The total score span is at most \(2rLJ\), an arbitrarily small fixed multiple of \(M^3\) by taking \(\zeta\) sufficiently small. The first-block representation alone is proper: different digit sums produce \(J\)-separated terms with residual difference \(<d^3V_0=J/2\), and equal digit sums reduce to ordinary positional uniqueness.

Put \(x_0=\lfloor M/(2d)\rfloor\), so \(x_0\asymp (rL V_0)^{1/3}\), with the constant depending on \(\zeta\). In the integer interval
\[
 0\le x-x_0\le U:=\left\lfloor V_0/(100 x_0^2)\right\rfloor
\]
there are \(\gg V_0^{1/3}/(rL)^{2/3}\) parameters and \(x^3-x_0^3\in[0,V_0)\). Expand the nonnegative integer \(x^3-x_0^3\) into its exact \(r_0\) ordinary digits of base \(L\). Among their \(O(rL)\) possible digit sums, one true sum \(T_0\) is attained by at least \(\gg V_0^{1/3}/(rL)^{5/3}\) different parameters. Fix one such sum by a deterministic rule **before the random strides**, and take
\[
                         c=d^3 x_0^3-JT_0.
\]
For those chosen parameters the ordinary score \(c+\sum_{i<r_0}(J+d^3 L^i)a_i\), with second-block digits zero, is exactly \(d^3x^3\). No modular lifting is substituted for equality. The central value \(d^3x_0^3\asymp M^3/8\) and the uniformly small \(O(rLJ)\) deviation ensure the whole host lies in \([1,M^3]\) and all its actual roots have height \(\asymp M\).

For the lower bound this already gives the required roots. For the upper bound, with high probability **no** coefficient vector whose second block is nonzero hits a positive cube up to \(M^3\): for a fixed such vector condition on all but one nonzero random stride, giving \(J\) distinct integer values and at most \(M\) hits. The expected count is at most \(VM/J=n^{-2+o(1)}\), since the translate is already fixed. On the complementary event all true scores therefore come from the first block, so are divisible by \(d^3\); for a cube this forces \(y=d x\). The equality then says
\[
                   x^3=x_0^3+O(rL V_0).
\]
The right side stays comparable to \(x_0^3\), by small \(\zeta\). The actual parameter window has length \(O(1+rL V_0/x_0^2)\ll V_0^{1/3}(rL)^{1/3}\). Together with the lower bound this proves (1) and \(H/m=n^{o(1)}\). These estimates count the entire cubic stock, including any additional first-block hits outside the initially planted digit-sum class.

One can also check its actual eighth-moment scale: after dividing scores by \(d^3\), the genuine four-score support has at most \(O(rL V_0)\) integer values, so Cauchy gives \(m^{5-o(1)}\) or more true eight-root words. The parameter population lies in a complete raw interval \([1,O(x_0)]\) with \(x_0=m n^{o(1)}\); complete cubic Hua gives the upper \(m^{5+o(1)}\) by positive counting. Scaling the Fourier variable by \(d^3\) is measure preserving. This is an actual fifth-scale endpoint for the realized \(m\), not an excess at size \(n\).

## 3. Simultaneous full-box modal behavior

The second-block Fourier \(\ell^1\) argument of [the generic box theorem](https://github.com/Su-long-ai/math/blob/4f31716f6b5c9956f4665ec9943b16a083a56ccb/notes/support-generic-score-gaps-no-local-ap-mass.md) applies with volume \(V_1=n^{\alpha+o(1)}\), and proves, on the same high-probability event, \(\|\widehat\mu_{1,q}\|_1\ll n^\epsilon\max(1,q/V_1)\) simultaneously for **all** \(q\le J\). The proof requires only \(q\le J\) for the residue sampling density and \(J\le n^6\) for the final union. This carries over to the whole coefficient law irrespective of the first block, since pointwise its Fourier transform is the second-block transform times a factor of absolute value at most one. A translate only multiplies by a unit phase.

Properness of the entire box holds with probability \(1-o(1)\): each nonzero coefficient difference involving the second block has exact integer cancellation probability at most \(1/J\), and there are \(Vn^{o(1)}\) possible differences; the other differences in the first block have already been handled. Fourier inversion gives (2) for \(q\le J\) on the uniform actual integer-score law. For \(q>J\), an actual residue class has at most \(1+\operatorname{span}(P)/q\ll rL\) distinct scores by ordinary integer spacing, so its mass is \(n^{o(1)}/V\), which also gives (2). In particular there is no unsupported gap at moduli larger than the sampling windows.

Each random stride is exactly uniform modulo \(d\) because \(J\) is an integer multiple of \(d^3\). The second block is proper already modulo \(d\) with probability \(1-o(1)\): for any nonzero second-block difference, one nonzero coefficient of magnitude \(<L<d\) is a unit mod \(d\), so the collision probability is \(1/d\), and \(V_1n^{o(1)}/d=n^{(2\alpha-4)/3+o(1)}=o(1)\) since \(\alpha<2\). Properness then holds modulo \(d^2,d^3\) too; the fixed block and translate are identically zero at all three depths. This proves the advertised exact split already at the actual prime.

## 4. Simultaneous modal behavior of the actual rooted stock

The map \(b\bmod q'\mapsto d^3 b\bmod q\) is injective, since \(q'=q/(q,d^3)\). So an ambient palette of at most \(K\) residues corresponds to at most \(K\) residues of the true parameter cube \(x^3\) modulo \(q'\). If \(q\) exceeds the actual cubic score diameter, every distinct score has a distinct residue and the hit mass is at most \(K/m\). In all other cases \(q\le M^3\) so divisor budgets are subpower.

For squarefree \(q'\), each cube residue has at most \(3^{\omega(q')}\) possible raw classes modulo \(q'\). Intersect each with the actual window of length \(H\); division by \(m\) gives \(n^{o(1)}K(1/m+1/q')\).

For general \(q'\), and any cutoff \(G\ge1\), the raw parameter values with \((x,q')>G\) cost at most \(n^{o(1)}(1+H/G)\): sum the multiples of divisors of \(q'\) larger than \(G\) in the actual window. For the rest, fix the cube residue and a prime power \(p^e\Vert q'\). If that residue vanishes mod \(p^e\), it forces \(p^{\lceil e/3\rceil}\mid x\). Otherwise its valuation is \(3u<e\), where \(u=v_p(x)\); division leaves a unit cube congruence, with at most three classes modulo \(p^{e-3u}\). Restoring \(p^u\) gives pitch \(p^{e-2u}\). In the vanishing case the precision \(\lceil e/3\rceil\) is also at least \(e-2\min(v_p(x),e)\). Thus each actual score residue gives at most \(3^{\omega(q')}\) raw classes of common pitch at least \(q'/G^2\) once it has a kept root. This includes \(2,3\): the unit cube kernel modulo any prime power has size at most three. Counting actual points in the parameter window, then reinstating the small trim, bounds the fraction by
\[
 n^{o(1)}\left((K+1)/m+G^{-1}+K G^2/q'\right).
\]
Choose \(G=(q'/K)^{1/3}\) when \(K<q'\), and use the trivial bound otherwise. This proves (3) over the entire modulus range. The stripping by the true common cube dilation is indispensable. Here all actual parameter roots satisfy \(0<x<d\), so the \(d\)-valuation of every actual cubic score is **exactly three**. At \(d^4\) the reduced modulus is \(d\), larger than the parameter span; every score residue then has at most three actual roots, by the field cube bound. Thus the collapse is genuine and has a precise terminal depth.

The box therefore addresses neither \(m\asymp n\) nor \(T_8=n^{5+\delta}\). It calibrates the distinction between full ambient anti-compression and genuine cube-score conditioning, with all ambient generators comparable and polynomially many actual high cubes. Removing a common raw dilation from the use of the cubic population would remove the collapsed \(d\)-packet; the construction does not assert a counterexample after such a hereditary cut.


## Finite full-box regression

The [official GitHub Actions job 150193910038](https://github.com/Su-long-ai/math/actions/runs/48844735694/job/150193910038), source \(\texttt{21c518f00618a1be6e1db9a9318f3dc14387b445}\), decodes **every** possible positive cube in a genuine proper equal-width box of volume \(10^{11}\), without expanding that many scores. At \(d=10007\) the first block has volume \(10^9\), and the second block has 100 distinct residues already modulo \(d\). The digit-sum plant selects two actual parameters \(6902,6905\) from center \(6900\) with digit sum 44. The complete raw parameter population is exactly \(6551,6773,6815,6818,6821,6902,6905\). The only genuinely in-range candidate from a nonzero second-block residue is rejected by the ordinary first-block digit gap. On the same prime \(d\), at \(d^2\), and at \(d^3\), the 100 equal-weight ambient bins coexist with one actual cubic bin, while the fourth digit \(d^4\) separates all seven cube scores. The sample checks exact decoding and local scale changes; it does not infer the asymptotic count from seven points.
