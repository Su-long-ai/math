# All-macro critical-height obstruction to reading an inherited mark before the opposite products

This sharpens [§5 of the exact product recut note](support-exact-matching-product-star-recut-and-mark-ambiguity.md): the fixed first quartet no longer needs small roots. For an arbitrarily large palette \(A\) in a **single positive dyadic window** at height \(M\asymp n^2\), there are \(\gg n\) choices of an actual first recut quartet for which \(\gg n/\log n\) distinct inherited primes and \(\gg n/\log n\) distinct exact opposite products on **each** of the two matchings occur. Each atom is an actual old exact equal-carry pair, fully signed raw- and score-private at its inherited prime. Both receiver norms on both recut shores are nonzero. The two old quartets have distinct ordinary defects. This does not refute an all-prime \(O(n)\) menu or exhibit a scalar excess.

## Two integral quadratic Pell arms with different ordinary defects

Let \(U=(x,y,z,w)\) have signed level \(d(x,y)-d(z,w)\), \(d(x,y)=x^3-y^3\). Take the coefficient list of each of its four roots in increasing order of parameter degree:
\[
\begin{array}{c|rrr|rrr}
 & \multicolumn{3}{c|}{U_1(r)} & \multicolumn{3}{c}{U_2(s)}\\
x&51480&-196560&183456&69612&-263760&235200\\
y&51480&-262080&183456&69612&-324240&235200\\
z&-27144&-104832&183456&-19428&-146160&235200\\
w&38376&-170352&183456&41052&-206640&235200
\end{array}
\]
In the first family \(h_1=x+w-y-z=65520\); in the second \(h_2=60480\). The two exact levels coincide:
\[
\Delta=76516612623360 .
\]
One way to derive the families is to use fixed \(h\), \(j=h r\), \(k=h(r-1)\), and
\[
X=h\left(A r-\frac{3A^2+1}{4A}\right),\qquad
Y=h\left(A r-\frac{A^2-1}{4A}\right).
\]
This solves \(jX^2-kY^2=h[(h(A^2-1)/(4A))^2-jk]\). Apply once the Pell norm-preserving transform
\[
(X,Y)\longmapsto \left(\frac{(2j-h)X+2kY}{h},\frac{2jX+(2j-h)Y}{h}\right);
\]
then take the roots as \((X\pm j)/2,(Y\pm k)/2\) with the transformed \(X,Y\). With slopes \(A=7/5,35/18\) the corresponding constants \((3A^2+1)(A^2+3)/(64A^2)\) have ratio \((12/13)^3\). This explains the matching levels with the displayed different \(h\)'s, and \(h_1,h_2\) clear all the fixed denominators. The two physical matching products on either arm are growing quadratics in its parameter: \(q_1=j k\), and in the other matching the two gaps have leading coefficients \(-hA,-hA\) since the transformed \(X-Y\) is exactly the negative of the original \(X+Y\). Thus each \(q_i\) is positive and strictly increasing eventually, and its norm right hand side \(N_i=4\Delta-h(h^2+3q_i)\) is a nonzero quadratic polynomial, nonzero outside a fixed finite set.

## Original marks from one real smooth quintic curve

Write \(F_i=d(x_i,y_i)\), the first chord scores of the actual quadratic-root families. Each is degree \(5\). Their two signed level identities give
\[
t_0=F_1(r)-F_2(s)
=d(z_1(r),w_1(r))-d(z_2(s),w_2(s)).
\]
For the fixed polynomials \(D_i(Z)=\operatorname{Res}_X(F_i(X)-Z,F_i'(X))\), an exact coefficient certificate modulo \(17\), with constant terms first, gives
\[
 D_1=(14,4,15,11,16),\qquad D_2=(14,10,14,9,10),
 \qquad \gcd(D_1,D_2)=(1).
\]
The executable regression computes the Sylvester determinants at five values and interpolates the two degree-four polynomials. The leading coefficients do not vanish in this certificate, so the fixed integral resultant of \(D_1,D_2\) is nonzero. For every sufficiently large prime outside a finite set, the reduction of the projective closure of \(F_1(r)-F_2(s)=0\) is smooth: an affine singular point would require a common critical value, and at infinity the leading binary form \(a_1r^5-a_2s^5\) has five simple zeros with both \(r,s\) nonzero. A smooth plane curve is geometrically integral here by projective Bézout, and its genus is six. The classical Weil estimate, stated explicitly in [Aubry–Perret, *Coverings of singular curves over finite fields*, §1, equation (1)](https://www.i2m.univ-amu.fr/perso/yves.aubry/ManuscriptaMathematica1995.pdf#page=2), now gives \(p+O(\sqrt p)\) affine points.

Discard the finitely many prime divisors of \(\Delta\) and \(h_1-h_2\). Native signed raw clashes, or a zero raw endpoint, cut out \(O(1)\) points of the curve by Bézout: each forbidden equality is a nonzero polynomial of degree at most two in \(r,s\), and so cannot contain the integral quintic. Restrict to inert \(p\equiv2\pmod3\); cubing is a permutation, so the remaining roots have signed score privacy too. Since a fixed \(r\bmod p\) has at most five \(s\)-solutions, each such prime has \(\gg p\) good \(r\)-residues. Note that \(p\mid t_0\) is a genuine old mark, while \(p\nmid\Delta\) cannot be read from the fixed recut level. The ordinary defects of the two old quartets differ by \(h_1-h_2=5040\); their difference is nonzero in integers and native residue alike.

## Freezing the first quartet while preserving height and the two exact products

Use primes \(p\in[2P,4P]\). The prime number theorem in the inert progression supplies \(\asymp P/\log P\) primes; it is also the quadratic-field special case of the [classical fixed-field Chebotarev asymptotic stated in Thorner–Zaman, §1](https://msp.org/ant/2019/13-5/ant-v13-n5-p02-s.pdf). Each contributes \(\gg P\) good integer \(r\)'s in \([1000P,1004P]\). Indeed this window contains a complete interval of residues at every such prime. The incidence sum is \(\gg P^2/\log P\), and every individual \(r\) contributes at most the number of primes. Therefore \(\gg P\) different actual \(r\)'s each have \(\gg P/\log P\) legal prime labels. Freeze any such \(r\), and hence the **whole first recut quartet** \(U_1(r)\), before choosing the witnesses for its marks.

At every selected prime choose an allowed residue \(s\), then choose an integer representative in \([883P,907P]\) with \(t_0\ne0\). The window contains at least six representatives (even for \(p=4P\)), while the quintic equation \(F_2(s)=F_1(r)\) has at most five integer roots. All eight true roots lie in one dyadic window such as \([170000000000\,P^2,340000000000\,P^2]\) for sufficiently large \(P\). This follows already from their displayed leading and lower-order coefficients. All roots on all considered intervals can be included in \(A\): this costs \(O(P)\) roots, and one may add an interval of \(P\) integers **inside the same window**. It follows that \(n\asymp P,\ M\asymp n^2\). On each prime an actual bank of size \(\asymp n\) contains its eight specified roots and can be filled from that interval: raw signed classes have multiplicity at most two within a length-\(P\) interval, remove the classes of the specified eight roots and zero, then take one per class. At an inert prime this also preserves signed cubic-score injection.

For fixed \(r,s\), the exact nonzero \(t_0\) is \(O(P^5)\) and has only \(O(1)\) prime divisors in \([2P,4P]\). Thus for each frozen \(r\) the many marks give \(\gg P/\log P\) distinct true parameters \(s\), and strict increase gives that many products on **each of the two original matching choices** for the opposite recut. This remains a linear read-order obstruction with all physical roots in the critical macro range. It imposes a fixed **nonzero** ordinary-defect difference and does not purport to survive a pruning of all bounded ordinary differences, or to provide a lower of order \(n^{5+\delta}\) under any old spectral weights. In particular it neither rules out a global \(O(n)\) product list nor turns the inherited \(p\) into a predictor given only \(U_1(r)\).

[Executable regression](../experiments/support-all-macro-matching-product-mark-ambiguity.mjs) checks the two exact polynomial level identities, both distinct ordinary defects, the mod-\(17\) critical-value certificate, a fixed genuinely macro first quartet, and its actual marked opposite witnesses and four nonresonant products.
