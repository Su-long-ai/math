# The finite zero-scale boundary of the D9 quadratic-subfield shape

**Main scalar theorem OPEN.** The normalized index-two D9 equations have an explicit finite-coordinate boundary at \(m=0\). In particular no real regular component can approach a finite boundary point with a nonzero cubic coefficient \(k\); at a good residue prime the same calculation gives a precise necessary prime support for the actual rational numerator of \(m\). This is a geometric/arithmetic constraint on the remaining generic shape locus, not the genus or a new physical global count.

Use the [same six-sum, index-two normalized equations](https://github.com/Su-long-ai/math/blob/89854d146c7d81f8b4474d1f8e571ba2edc3e40f/notes/support-nonpure-d9-r6-index2-vanishing-p-pivot.md):
\[
 r=s^3+ps+q,\quad Z=(-3r+b)s+c(s^2+2p/3)-hr/4,\quad d=(1-h)/12,\quad v=m^3 ,
\]
with \(\operatorname{Res}_s(r,X-Z\bmod r)=X^3+kX-l\) and the quartic-square identity of that note. We study the actual residual system at \(m=v=0\), without dividing by \(c,K,L\), so the following classifies its finite-coordinate special fibre.

## 1. Exact boundary normal form

At \(m=v=0\),
\[
 Z^3+kZ-l=-27r(s-d)Q_4^2.                                      \tag{1}
\]
If \(X^3+kX-l\) has three distinct roots, the polynomial composition on the left has at least six distinct roots of odd multiplicity. Indeed its three disjoint fibres under the degree-four polynomial \(Z\) have total multiplicity 12, and each fibre root of multiplicity \(e\) decreases the count of odd roots from that multiplicity by at most \(2(e-1)\). The total finite ramification of \(Z\) is at most \(\deg Z'=3\). But the right of (1) has odd support of size at most four. This works over any algebraically closed field of characteristic zero or \(>3\). Thus write \(X^3+kX-l=(X-\alpha)^2(X+2\alpha)\), allowing \(\alpha=0\); \(k=-3\alpha^2,\ l=-2\alpha^3\).

The squareclass from (1) says that \(Z+2\alpha\) has the same odd root support as \(r(s-d)\). The cubic \(r\) cannot be squarefree:
* If \(d\) is not a root of a squarefree \(r\), that support has size four, so \(Z+2\alpha=-3r(s-d)\). Comparing \(s^3\)-coefficients would give \(12d+h=0\), whereas it is 1.
* If \(d\) is a root and \(\alpha\ne0\), the two other roots of \(r\) must both map to the simple root \(-2\alpha\). This contradicts the actual norm identity, with multiplicities.
* If \(\alpha=0\) and \(r\) is squarefree, the norm gives \(r\mid Z\); the leading coefficients force \(Z=-3r(s+h/12)\). The squareclasses of \(Z\) and \(r(s-d)\) then give \(d=-h/12\), again impossible.

Consequently \(r=(s-a)^2(s+2a)\). The squareclass and the norm at \(r=0\) now yield
\[
 Z+2\alpha=-3(s+2a)(s-d)(s-w)^2 .
\]
If the two displayed linear factors coincide, their double zero is legitimate: the root \(-2a\) of \(r\) must map to \(-2\alpha\) (also at \(a=\alpha=0\)), and the squareclass makes its zero even. If they are distinct, their zeroes follow directly from odd support. The norm also gives \(Z(a)=\alpha\). Comparing the \(s^3\) coefficient, then evaluating at \(a\), gives
\[
 w=a-1/24,\qquad \alpha=-a(a-d)/192,\qquad
 c=-\frac{48(a-d)+1}{192}.
\]
This describes all the finite-coordinate boundary points, including the \(k=0\) cases \(a=0\) or \(a=d\). Conversely these expressions solve the boundary identities (the certificate checks them; \(Q_4\) can also be read from (1) by taking out \(s-a\) from \(Z-\alpha\)).

## 2. Exact obstruction to approaching the ordinary boundary

After the usual \(F_4\) solve for \(q\), the residuals \(g_3,g_2,g_1\) depend on the scale only through \(v\); \(g_0=g_0^{\rm un}(v)-mk/27\). On the boundary set \(u=a-d\) and
\[
 A(u)=1728u^2+24u+1,\qquad B(u)=1728u^2+48u+1 .
\]
The exact partial derivatives at the boundary are
\[
 \frac{\partial g_3}{\partial p}=\frac{A(u)}{995328},\qquad
 \frac{\partial (g_2|_{g_3=0})}{\partial b}
        =\frac{a u B(u)}{576 A(u)} .                              \tag{2}
\]
Both quadratics have negative discriminant. For a finite **real** boundary with \(k\ne0\), \(au\ne0\), and both derivatives in (2) are nonzero. Hence \(g_3,g_2\) solve locally and uniquely for \(p,b\) as analytic functions of \(c,h,v\). At \(v=0\) these solutions are exactly the explicit boundary family because \(a=d-4c-1/48\) is uniquely read from \(c,h\). In particular the reconstructed \(g_0^{\rm un}(v)\) is \(O(v)\) there. At actual \(v=m^3\) the remaining equation is \(-mk/27+O(m^3)=0\), impossible with \(m\ne0\) approaching zero and \(k\) bounded away from zero. This is not a compactness assertion at infinity: coefficients may diverge, or \(k\) may vanish. In characteristic zero over the algebraic closure, a finite limit with \(k\ne0\) must instead have \(A(u)B(u)=0\).

There is a precise local rational version as well. At a prime \(\ell>3\) with integral normalized \(c,h,b,p,q,k,l,m\), if \(\ell\mid m\) and \(k\) is a unit, the reduction is of the above form, with \(a=d-4c-1/48\). If \(A(u)B(u)\) were a unit, the exact \(m=v=0\) parameters at the same integral \(c,h\) and the genuine \(v=m^3\) solution would agree to accuracy \(O(v)\) by the two-variable Hensel inverse. Then \(g_0\) could not vanish, by comparing \(\ell\)-adic valuations of the \(O(m^3)\) term and \(-mk/27\). Thus every such prime must divide the evaluated \(A(u)B(u)\). This statement deliberately excludes denominator primes and primes where \(k\) is not a unit; it is **not** a complete denominator forecast on the true octet.

For the generic shape genus calculation this supplies the exact finite \(m=0\) boundary alternatives, rather than an assumption of simple zeros of \(v\) in an unstripped elimination polynomial. It does not analyze places where some other normalized coordinates have poles, nor the behavior at \(k=0\).

**Exact evaluation certificate:** [b531e728: experiments/check_support_d9_r6_index2_zero_scale_boundary.py](https://github.com/Su-long-ai/math/blob/b531e72806ce1ea8a808ae0cd77dd25281c7d1fb/experiments/check_support_d9_r6_index2_zero_scale_boundary.py).


## 3. The two actual complex germs, and a sharper good-prime gate

The full \(2\times2\) minors of \((g_1,g_2,g_3)\) in \((p,b)\) sharpen (2), since either pair of independent equations can be inverted. The minor from rows \(2,3\) is
\[
                 -au B(u)/573308928 .
\]
Modulo \(B(u)\), the minor from rows \(1,3\) becomes
\[
         au\big((1152u-12)d-48u-1\big)/6879707136.
\]
For \(k\ne0\), the common rank-drop cases therefore have
\[
 B(u)=0,\qquad d=(48u+1)/(1152u-12) .                         \tag{3}
\]
At these cases the remaining minor also vanishes and \(\partial g_3/\partial p\ne0\). This is a two-point palette over \(\mathbb Q(\sqrt{-2})\), not just a union of two quadratic loci in one coordinate. Over characteristic \(>3\), \(1152u-12\) cannot vanish at a root of \(B\), since \(B(1/96)=27/16\). In particular the good-prime statement of §2 can be sharpened: at every indicated prime dividing \(m\), the true reduced coefficients must meet **both** equations (3). Such a prime necessarily splits in \(\mathbb Q(\sqrt{-2})\). We still make no claim on the primes of normalization denominators or \(k\).

Both complex points in (3) actually support unique regular germs, with finite nonzero \(k=-1/330225942528\) at their boundary. Here is the local argument and the check that the germ does not remain at a singular physical level. Solve \(g_3=0\) for \(p\) and use \(x=b-b_0(c,h)\) for deviation from the explicit boundary section in §1. Write the two other residuals and the last uncorrected residual as
\[
    G_i=xD_i(x,c,h)+vE_i(x,c,h,v)\quad (i=1,2),\qquad
    G_0=xD_0(x,c,h)+vE_0(x,c,h,v)-mk/27 .
\]
At (3), \(D_1,D_2,D_0\) vanish. The Jacobian of \(D_1,D_2\) in \(u,d\) is nonsingular: their leading conditions are the simple quadratic \(B(u)=0\) and the nonzero affine \(d\)-condition in (3). The third derivative needed here is exact: the total \(x\)-derivative of \(D_0\) after this local two-equation solve at \(v=0\) is zero (the \(3\times3\) determinant in the certificate).

For any branch not contained in \(m=0\), \(x\) cannot be identically zero; moreover \(G_0=0\) and \(k\ne0\) at the point give \(m/x\to0\), because \(D_0\to0\) and \(v=m^3\). Put \(y=m/x\) and \(T=v/x=x^2y^3\). Solve \(G_i/x=D_i+T E_i=0\) for \(u,d\) analytically in \(x,T\). Then \(G_0/x=D_0+T E_0-y k/27\) with \(T=x^2y^3\) uniquely solves \(y\) analytically in \(x\), since its \(y\)-derivative at the boundary is \(-k/27\ne0\). This constructs the germ, and proves uniqueness and smoothness with local parameter \(x\). The exact derivative vanishing just noted gives \(m=xy=O(x^3)\), so \(v=O(x^9)\); calculations through degree three may harmlessly set \(v=0\).

To certify the first nonzero coefficients, lift the two simple roots \(u=3,4\bmod11\) of \(B\) and their \(d=2,8\bmod11\) solutions. The local \(D_1,D_2\) Jacobian is a unit there. The corresponding actual truncated solutions for \((u,d)\), through \(x^2\), are
\[
 (3+3x+8x^2,\ 2+10x+10x^2),\qquad (4+x^2,\ 8+3x+5x^2)
 \pmod {11}.
\]
In the integer numerator of the uncorrected \(G_0\) the \(x^3\) coefficients are respectively \(4,3\bmod11\); all denominators of this numerically fixed chart are units there. The first actual \(m\) term therefore has order exactly three, and \(v=m^3\) has order nine, not a simple zero. In the true discriminant expression \(4k^3+27l^2\) the \(x^3\)-coefficient is \(8\bmod11\) on both lifts. Thus the resulting germ is not confined to that singular level; the other singular level \(4k^3+3l^2=0\) is already avoided at the centre. The certificate also checks \(c,h,K,L,k\ne0\) at the centres.

These are actual geometric index-two polynomial charts over the algebraic closure (not claimed rational or integral). From the quartic-square word, reinstating the nonzero scale gives odd \(W\) in the squared affine parameter; \(r,Z\) are even, their respective degrees \(6,9,8\) imply birationality. The monic cubic of \(Z\) over the \(r\)-line recovers the quadratic-section condition: its coefficients have degrees at most \(1,2,4\) in \(r\), its \(Z^2\) coefficient is proportional to \(r\) from the trace normalization, and the constant and \(Z\)-terms at \(r=0\) are fixed by the original norm. Comparing with \(3rW^2=4(l-Z^3-kZ)-r^3-4kr\) therefore leaves \(W^2\) equal to a nonzero leading \(r^3\) plus terms of total degree at most two in \(r,Z\). Thus a blanket geometric contradiction in the regular remaining index-two chart is not possible. Further work must distinguish its actual rational points. The \(k=0\) limits, and limits with poles in other normalized coefficients, are still untouched.

The [extended exact certificate](https://github.com/Su-long-ai/math/blob/7f82869939b1d2c33a51642b63f01cf982d7e7f5/experiments/check_support_d9_r6_index2_zero_scale_boundary.py) checks (2), (3), the Jacobian determinant and its vanishing third-row comparison in the quadratic field, and the two degree-three jets modulo 11. The modular jets show nonvanishing only after the actual local-rank hypotheses have been verified; they are not a finite-field replacement for the rational problem.


## 4. The two \(k=0\) lines also have only finitely many exits

At finite \(m=0\), \(k=0\) means \(a=0\) or \(a=d\). Write \(e=a\) in the first case and \(e=a-d\) in the second; in either case the boundary line is \(e=0\) with coordinate \(d\). This section shows that each entire line can meet the closure of \(m\ne0\) only at finitely many algebraic parameter values. It does not say that those exceptional exits are absent.

Work generically along each line, where \(g_3\) solves \(p\). Keep \(x=b-b_0(c,h)\) as above, and write \(G_i=xD_i+vE_i\) for \(i=1,2\). Use the two equations \(D_i+T E_i=0\), \(T=v/x\). The exact Jacobian in \((e,T)\) is generically nonsingular in both cases; the certificate verifies this already by exact specialization \(d=1\). In particular at least one \(E_i\) is nonzero. Thus \(x\) cannot vanish identically on a genuine approaching branch, and its actual \(T=v/x\) has limit zero (otherwise \(D_i\to0\) and a unit \(E_i\) contradict either the nonzero limit or a pole). The equations now solve \(e,T\) analytically in \(x,d\). Their exact Jacobian in \((e,x)\) at \(x=0\) has zero determinant identically along either line. Therefore \(T_x(0,d)=0\) along the solved family, so
\[
          T=x^2\tau(x,d),\qquad v=x^3\tau(x,d),\qquad m=x w,\quad w^3=\tau(x,d).
\]
All low Taylor coefficients are rational functions of \(d\), since the solves are through a fixed nonzero Jacobian over \(\mathbb Q(d)\). The certificate checks \(\tau(0,1)\ne0\), both lines, so outside a finite parameter set \(w\) has a finite nonzero limit.

Under these solves \(k=x^2 k_2(d)+O(x^3)\): its derivative in \(e\) at the boundary is zero by \(k=-3(a(a-d)/192)^2\), and the univariate \(x\)-derivative at \(e=0,v=0\) is identically zero on both lines. Also \(k_2(1)\ne0\) on both. The constant and linear coefficients of \(G_0^{\rm un}\) vanish along the solved family. If its \(x^2\)-coefficient is not identically zero in \(d\), this already restricts every exit to its finitely many zeros (plus the named finite failed pivots). Otherwise write \(A_0(d)\) for its \(x^3\)-coefficient. The necessary condition at an exit is
\[
       G_0^{\rm un}-mk/27=0,\quad
       w_0=27 A_0/k_2,\qquad (27 A_0)^3-\tau_0 k_2^3=0 .             \tag{4}
\]
This calculation also works for moving \(d\) on a true branch: the lower coefficients are either identically zero as functions of \(d\), or their zero set is already the desired finite exceptional set.

* For the line \(a=0\) the last rational function in (4) is nonzero, as seen at \(d=1\) by the exact finite coefficient comparison.
* For \(a=d\), if the rational function in (4) is not identically zero, the same conclusion holds. If it is identically zero, the nonzero \(w_0=27A_0/k_2\) fixes the unique analytic cube-root branch near the point, with \(w_1=\tau_1/(3w_0^2)\). The \(x^4\) coefficient of \(G_0^{\rm un}-xwk/27\) is then a rational function of \(d\); at \(d=1\) it equals \(237708\ne0\). It again restricts exits to a finite set.

At the omitted \(d=0\), the two lines meet at one already finite boundary shape. The failed Jacobian, denominator, \(\tau_0\), and \(k_2\) values are also finite because each used function is verified nonzero at one rational value. Thus **all finite-coordinate \(m=0\) limits of the generic \(m\ne0\) shapes lie in a fixed finite set**, including the two nonzero-\(k\) germs above. This is a geometric boundary statement independent of actual coefficient heights. The possible poles of other coordinates and the genus and arithmetic of the surviving curves are still open; no global E8 charge follows from finite boundary alone.

**Exact coefficient certificate for the two \(k=0\) lines:** [ffdade52](https://github.com/Su-long-ai/math/blob/ffdade5297c4b566e6cd8f614fa3aab07fe73d2b/experiments/check_support_d9_r6_index2_zero_k_exit.py).



## 5. A repeated leading sum root is necessary at any polar exit

Suppose a place over \(m=0\) instead has a pole in a normalized shape coefficient. Work over its geometric local field, permitting a finite ramified extension to choose a scale \(\Lambda\) attaining the largest weighted pole among \(h,c,b,p,q\) of respective weights \(1,2,3,2,3\). Replacing \(s\) by \(\Lambda s_1\) and scaling the raw polynomials by their leading degrees makes the new coefficients integral; \(r\) stays monic. The new \(d\) is \(d/\Lambda\), the scale terms are \(m_1=m/\Lambda,\ v_1=m_1^3\), and \(\delta_1=12d_1+h_1=1/\Lambda\). These all reduce to zero. Suppress the subscripts 1 in what follows.

At this weighted limit the odd-fibre and norm comparison of §1 (now with \(12d+h=0\)) gives \(\bar Z=-3\bar r(s-\bar d)\) and \(\bar b=\bar c=\bar k=\bar l=0\). Here are the cases: for squarefree \(\bar r\) with \(\bar d\) not a root, parity makes \(\bar Z+2\alpha=-3\bar r(s-\bar d)\), so all norm values would be \(-2\alpha\), forcing \(\alpha=0\). If \(\bar d\) is one root, the other two cannot both map to simple \(-2\alpha\) unless \(\alpha=0\), when the norm gives \(\bar r\mid\bar Z\). For repeated \(\bar r=(s-a)^2(s+2a)\), use the same squares as in §1: now \(w=a\) instead of \(a-1/24\), so again \(\bar Z+2\alpha=-3\bar r(s-\bar d)\); evaluating at \(a\) gives \(\alpha=0\). Monicity gives \(\bar Q_4=\bar r(s-\bar d)\).

Put \(Z_1=c(s^2+2p/3)+bs\) and let \(e>0\) be its coefficient order. It is not identically zero on the retained generic \(c\ne0\) chart. The norm of \(X-Z_1\) on \(r=0\) shows \(\operatorname{ord}k\ge 2e\), \(\operatorname{ord}l\ge3e\), and \(r\mid Z_1^3+kZ_1-l\). Take a lift \(s_0\) of any reduced \(r\)-root other than \(\bar d\) and work in the local power-series ring in \(s-s_0\) over the coefficient valuation ring. \(s-d\) is a unit there. Write \(S=s-d+\delta/12\) and use
\[
 A=\sqrt{\frac{S^3-v/108}{s-d}},\qquad B=-\frac{S^2}{2A(s-d)} .
\]
The square root exists locally by Hensel and is chosen to reduce to \(s-\bar d\); \(B\) reduces to \(-1/2\). The actual \(Z=-3r S+Z_1\) identity reads
\[
 Q_4^2=(rA+BZ_1)^2+
 \left(\frac{S}{3(s-d)}-B^2\right)Z_1^2+\frac{kS}{9(s-d)}
 -\frac{Z_1^3+kZ_1-l}{27r(s-d)}-\frac{mk}{27(s-d)} .
\]
The last two terms are of coefficient order \(>2e\): division by monic \(r\) in the first preserves its order, and the second uses \(\operatorname{ord}(m)>0\). Thus \(Q_4-rA-BZ_1\) has coefficient order at least \(2e\), since \(Q_4+rA+BZ_1\) has nonzero reduction \(2\bar r(s-\bar d)\). Comparing the coefficient at order \(2e\) now gives, **locally at every reduced \(r\)-root away from \(d\)**,
\[
                    \bar r\mid Z_{1,e}^2/12+k_{2e}/9 .          \tag{5}
\]
The residues here include multiplicity at a repeated root; \(k_{2e}\) may be zero.

If \(\bar r\) were squarefree, at least two of its three roots are away from \(\bar d\). Put \(z_1,z_2,z_3\) for the respective values of \(Z_{1,e}\); the trace identity gives \(\sum z_i=0\) and \(k_{2e}=-\sum z_i^2/2\). By (5) two squares equal \(-4k_{2e}/3\). If their values are equal, the third is their negative double and substitution gives all zero; if the two values are opposite, the third is zero and the same conclusion holds. Three distinct zeros are impossible for the nonzero quadratic-or-linear leading \(Z_{1,e}\). Thus **\(\bar r\) must have a repeated root**, even when \(\bar d\) happens to equal a simple root.

This also constrains the first nonzero relative \(b,c\)-jet. If \(\bar r=(s-a)^2(s+2a)\) with \(a\ne0\) and \(\bar d\ne a\), the repeated root is away from \(d\); its value \(z_a\) and the simple value satisfy \(z_{-2a}=-2z_a,\ k_{2e}=-3z_a^2\). Equation (5) forces \(z_a^2=4z_a^2\), so both vanish. Hence \(Z_{1,e}\) is proportional to \((s-a)(s+2a)\) and the leading \(b,c\) obey \(b_e=a c_e\). If \(\bar r=s^3\), then \(\bar d\ne0\) (else all leading weighted variables would vanish); (5) at zero forces \(s^2\mid Z_{1,e}\), giving \(b_e=0\). The remaining double-root collision \(\bar d=a\) gives no such vanishing from the simple other root.

These are necessary weighted conditions, not yet a full classification of polar exits or a proof of positive genus.
