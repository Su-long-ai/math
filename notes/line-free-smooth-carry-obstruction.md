# Polynomially many realized carries even on line-free smooth fibres

A subpower bound for the **number of realizable carry labels** is false for a fixed nonzero score in a proper balanced rank-two root box, even after excluding all actual rational lines and all singular digit curves. This is **not** a counterexample to the linear fixed-level fibre estimate: the family below contains only about a small power of the box volume. It shows why a weight-aware sum over carry labels is needed beyond [the present small-carry theorem](fiber-rank-two-gap-degree-six-projection.md).

## 1. A fixed level and many true points in one proper box

Let \(L\) tend to infinity. Take a prime \(q\asymp L^{1/12}\), \(q\equiv1\bmod13\), and put \(H=q^2\). Choose \(h\asymp L^{7/6}\) with \(h+1\) prime, \(13\mid h\), and \(q\nmid h\). The prime number theorem in the fixed progression \(1\bmod13\) supplies enough primes \(h+1\); the at most \(O(h/q+1)\) prospective parameters with \(q\mid h\) are negligible. The root box is
\[
 \mathcal A=\{(h+1)x+h y:1\le x,y\le L\}.
\]
It is proper because \(h>L\) and the pitches are relatively prime: equality would force \(h\mid x-x'\), hence \(x=x',y=y'\). Its size is \(L^2\) and its ambient maximum is \((2h+1)L\), so it is genuinely short of full interval density by a fixed power.

Choose integers \(s=q z\) with \(L/6\le s\le L/5\), \(s\equiv2\bmod13\), and \(q\nmid z\). Define
\[
 \begin{gathered}
 a=Hh,\qquad b=H(1-h),\qquad m=Hh+s,\qquad
 X=4hs+2Hh+2s^2/H-H,\\
 (Z_1,Z_2;Z_3,Z_4)=(X+a,X+b; X-m,X+m).
 \end{gathered}
\]
The definition makes \(HX=2m^2-a^2-b^2\). The four cubes consequently satisfy the exact identities
\[
 Z_1^3+Z_2^3-Z_3^3-Z_4^3=a^3+b^3
   =H^3(3h^2-3h+1),\qquad Z_1+Z_2-Z_3-Z_4=H.
\]
In particular the ordinary defect grows as a fixed power. All four roots are positive/distinct for large \(L\). Their common gcd divides the ordinary defect \(H=q^2\), but each root is \(2z^2\not\equiv0\bmod q\), so the gcd is one.

Let \(u\) be the residue of \(X\) in \([0,h)\). Retain only \(L/4\le u\le L/3\). Write
\[
 w=(2s^2/H-H-u)/h,\qquad k=4s+2H+w=\lfloor X/h\rfloor,\qquad v=k-u.
\]
The digits of the four roots relative to the displayed pitches are
\[
 \begin{split}
 x&=(u,u+H,u-s,u+s),\\
 y&=(v+H,v-2H,v+s-H,v-s+H).
 \end{split}
\]
Here \(w=O(L^{2/3})\), \(k=4s+o(L)\), and \(v\) stays between \(L/3+o(L)\) and \(11L/20+o(L)\). All eight digits therefore lie in \([1,L]\). The four \(y_i\) are distinct (the potential coincidences \(s=0,H,2H,3H\) or negative \(s\) are excluded by the ranges), and
\[
 E=\sum_i\sigma_i y_i^3
 =-3Hv^2+\bigl(15H^2-6(s-H)^2\bigr)v-7H^3<0,\qquad
 \sigma=(1,1,-1,-1).
\]

There are \(\gg L^2/(q h)\asymp L^{3/4}\) parameters after all these restrictions. Here are uniform details for the quadratic congruence, although \(h\) itself is not prime. Write \(z=2+13j\) and \(u=7+13b'\), valid because \(q\equiv1\), \(H\equiv1\bmod13\). The congruence \(u\equiv2z^2-H\bmod h\) becomes, with \(D=h/13\),
\[
 b'\equiv26j^2+8j+(1-H)/13\pmod D.
\]
The input \(j\) ranges in an interval of length \(\asymp L/q\), the output \(b'\) in one of length \(\asymp L\). The count differs from their size product divided by \(D\) by \(O_\eta(D^{1/2+\eta})\). Expand both interval indicators over \(\mathbb Z/D\mathbb Z\); at frequency \(a'\ne0\) the complete quadratic Gauss sum with any linear twist has size
\(O(D^{1/2}\sqrt{\gcd(a',D)})\), from squaring and counting displacements (the factor \(52\) is fixed). The input interval's normalized Fourier \(\ell^1\) norm is \(O(\log(2D))\). For the output interval its nonzero Fourier coefficients are \(O(\min(|I|/D,1/|a'|_D))\). Their sum weighted by \(\sqrt{\gcd(a',D)}\) is
\[
 O\!\left(\log(2D)\sum_{d\mid D}d^{-1/2}\right)=O_\eta(D^\eta).
\]
Indeed use \(\sqrt{\gcd(a',D)}\le\sum_{d\mid \gcd(a',D)}\sqrt d\) and sum harmonically on nonzero multiples of each \(d\). The same discrepancy bound holds for the exceptional subprogression \(q\mid z\): it changes the input polynomial's leading coefficient to \(26q^2\), and \(q\nmid D\). Its expected main term is only \(O(1/q)\) of the former. The combined \(O_\eta(D^{1/2+\eta})\) errors are negligible because \(D^{1/2}\asymp L^{7/12}\).

Finally the realized degree-three tensors of these points are all different. Use the third-degree mixed coefficient computed with the unsheared integer coordinate \(Y=x+y\), namely \(\sum_i\sigma_i Y_i^2 x_i\). It is a linear combination of the usual mixed coefficients and here equals
\[
 H(k-H)^2-4kHs=H(kw+H^2).
\]
In the ranges above \(w=\lfloor(2s^2/H-H)/h\rfloor\ge1\) is nondecreasing, and \(k\) strictly increases in \(s\). Thus different parameters have different tensors at one scalar score.

## 2. None of these root tuples lies on a rational affine line of the fixed level

Modulo \(13\), the roots are \((X,X+1;X-s,X+s)\) with \(X\equiv7\), \(s\equiv2\). Swap the first two positive positions for the direction calculation, obtaining \((8,7;5,9)\). If a rational affine line lies on the actual cubic level and contains such a tuple, an integral primitive direction \(d\) must satisfy
\[
 \sum_i\sigma_i d_i^3=\sum_i\sigma_i Z_i d_i^2=\sum_i\sigma_i Z_i^2d_i=0.
\]
Modulo \(13\) the primitive direction remains a nonzero projective vector. The linear condition eliminates \(d_1=d_3-3(d_2+d_4)\). On the projective conic
\[
 8(d_3-3(d_2+d_4))^2+7d_2^2-5d_3^2-9d_4^2=0
\]
in \((d_2,d_3,d_4)\), normalize the first nonzero coordinate to one. Its fourteen projective triples are
\[
 (1,0,1),(1,0,6),(1,4,0),(1,4,2),(1,5,2),(1,6,1),(1,6,5),
 (1,7,4),(1,8,4),(1,8,6),(1,12,0),(1,12,5),(0,1,4),(0,1,11).
\]
The cubic evaluations in the same order are \(5,1,3,12,12,5,12,5,5,1,3,12,8,12\), all nonzero. This finite computation is independently reproducible in [the accompanying experiment](../experiments/line_free_smooth_carry_checks.py).

## 3. Many labels have genuinely smooth degree-six digit curves

For the specified \(y\) and label tensor, use the [nonzero-coefficient digit curve proof](fiber-rank-two-gap-nonzero-coefficient.md). Smoothness at infinity holds by distinct positive \(y_i\). Write the label tensor as \((C,B,A_1,E)\), with \(P=EB-A_1^2\) and \(T=E^2C-3EA_1B+2A_1^3\). An affine singularity forces either \(P=0\) or, for one of seven partitions of the four slots into two unordered nonempty blocks, total first block weight \(W=\sum_{i\in I}\sigma_i y_i^3\) satisfying
\[
  W(E-W)(T^2+4P^3)-E^2P^3=0 .
\]
Indeed the centered second and third moments at a singular point are realized by two ratios with total weights \(W,E-W\); substituting their moment equations gives this identity. It also includes the exceptional single-ratio case after removing \(P=0\).

These are finitely many bounded-degree equations in the integer pair \((s,v)\). To express the labels in \(s,v\), use
\[
 u=\frac{h(4s+2H-v)+2s^2/H-H}{h+1}
\]
and the coordinates from Section 1, and clear the fixed denominators. None of the eight resulting polynomials is identically zero for large \(h\). Evaluate at \(s=4H,v=6H\); dividing all the digits by \(H\), as \(h\to\infty\) the limiting values are \(x=(12,13,8,16)\), \(y=(7,4,9,3)\). The normalized \(E,P,T\) are \(-349,-118676,-81766035\). With first-block weights the four singleton weights \(343,64,-729,-27\) and the three two-slot sums pairing the first slot with any other, all seven displayed expressions are nonzero (see the exact check). The expressions are homogeneous in the original digit coordinates, so this test is uniform even when \(H\) also grows.

All geometrically integral nonlinear plane components have only \(O(L^{1/2}\log(2L))\) integer points in the \((s,v)\) box by the [uniform affine curve estimate](https://arxiv.org/pdf/1904.13109). Components defined only over an extension contain at most boundedly many rational points by intersection with a distinct conjugate. For a rational line, any two distinct integer points in the box give a primitive integer direction \((\alpha,\beta)\) of size \(O(L)\), and all integral points on it form one progression with that difference. If \(\alpha=0\), there is at most one of the selected points since each \(s\) determines \(v\). Otherwise \(u\) being an integer imposes
\[
 2s^2-4Hs-3H^2+Hv\equiv0\bmod (h+1).
\]
Substitution of the line parameter gives a genuine quadratic modulo the prime \(h+1\) with leading coefficient \(2\alpha^2\ne0\). Possible parameters lie in an interval of length \(O(L)<h+1\), so it supplies at most two selected points. Thus the singular and \(P=0\) exceptions together cost only \(O(L^{1/2}\log(2L))\), negligible against \(L^{3/4}\).

We obtain \(\gg L^{3/4}\) distinct realized carry tensors on one fixed nonzero level, with all four leading digits distinct, smooth geometrically integral degree-six digit curves, no actual rational-line tuple, and primitive roots. The level and ordinary defect depend on the box parameters; the ordinary defect is still much smaller than the entire ambient range. This neither saturates the fixed-level bound nor certifies fully macroscopic chord statistics. Its role is to show that controlling only the number of possible, realized, smooth, or non-line carry labels cannot supply a subpower budget. A successful carry argument must weight these labels or use additional geometry.
