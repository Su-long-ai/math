# Two-source Gram on the actual equal horizontal mark

A complete-fibre estimate for the **same** recovered rational horizontal observable of [the original mark supplier](https://github.com/Su-long-ai/math/blob/8c2d6b9f948ecf48aa6541ffe7c72c44b490cef8/notes/support-native-global-marks.md) and the original four-by-four crossing raw/score masks. It gives a finite-prime mixed **Haar upper** on arbitrary separately weighted actual rows, with no artificial equal-mark conditioning of the input. It is not a lower at an old selected character and does not pay the prime names.

## 1. Statement, exact orientation and live chart

Write \(f(x)=x^3+\kappa x\), and put \(E_i=(x_i,y_i;u_i,v_i)\), \(J_i=x_i-y_i,\ K_i=u_i-v_i,\ P_i=J_iK_i,\ G_i=f(x_i)-f(y_i)\). On both sources and on a variable target \(F=(X,Y;U,V)\), the true directed score is \(t=f(x)-f(y)-f(u)+f(v)\). Over the named \(\mathbf F_q\), \(q>3\), put \(r=X-Y,\ s=U-V,\ g=f(X)-f(Y)\), and let
\[
          H_i(F)=\frac{(g-G_i)(rs-P_i)}{(r-J_i)(s-K_i)} .
\]
The open chart includes nonzero \(J_i,K_i,r,s,r-J_i,s-K_i,H_i\). Requiring \(H_i\ne0\) is substantive: in particular it prevents adding the structurally coherent \(g=G_i\) or \(rs=P_i\) levels to the claim. The sign orientations are those of the actual rows, not new choices in the Gram. For example both differences in the numerator change sign on source/target interchange, so \(H(E,F)=H(F,E)\).

The phase \(L(E_i,F)\) is any fixed nontrivial monomial for a fixed multiplicative character \(\chi\ne1\) in the 64 literal factors \(a_\ell\pm b_j,\ f(a_\ell)\pm f(b_j)\); \(a=(x_i,-y_i,-u_i,v_i)\) and \(b=(X,-Y,-U,V)\). Nontrivial means that some exponent is nonzero modulo the order of \(\chi\). On the chosen open chart one may require all these crossing factors units, whether or not they occur in the phase. There may be additional fixed-degree algebraic finite-field unit filters; changing their degrees changes constants. The original two endpoint measures may be arbitrary, but an arbitrary extra **coupled** weight on pairs before the Gram is not one of these filters.

Call a source pair generic here if their 16 oriented source scores \(f(\pm x_i),f(\pm y_i),f(\pm u_i),f(\pm v_i)\) are distinct and nonzero, and each source raw value \(z\) has \(f'(z)\ne0\), \(-3z^2-4\kappa\ne0\). Further require
\(J_1,J_2,K_1,K_2,J_1-J_2,K_1-K_2,G_1-G_2\ne0\).
If \(P_1=P_2\), require \((K_1/J_2)^3\ne1\), \((J_1/K_2)^3\ne1\). For such a pair,
\[
 \left|\sum_{\substack{F\ {\rm on\ actual\ level}\ t\\H_1(F)=H_2(F)=h\\{\rm both\ charts\ live}}}
                \chi(L(E_1,F)/L(E_2,F))\right|\ll \sqrt q
 \tag{1}
\]
for all but \(O(1)\) values \(h\in\mathbf F_q^\times\), with the direct bound \(O(q)\) for each of the other levels. All constants here and below are independent of \(q,t,\kappa\), the source pair and the order of \(\chi\).

On separately weighted actual source and target rosters at the same exact \(t\), push the weights down to the four raw residues; this **adds** weights, and does not replace either roster. Suppose \(\sum|\alpha|,\sum|\beta|\le1\) and every fixed pair of raw slots of the two measures has maximum joint atom at most \(\epsilon_\alpha,\epsilon_\beta\), respectively (take absolute weights for complex amplitudes). Then for the actual mixed kernel, with no conditioning on \(h\) in the input,
\[
 {\mathbb E}_{\xi\in\mathbf F_q}
 \left|\sum_{E,F}\alpha_E\beta_F
   1_{\rm live}\,e_q(\xi H(E,F))\,\chi(L(E,F))\right|^2
 \ll q^{3/2}\epsilon_\beta+q^3\epsilon_\alpha\epsilon_\beta .
 \tag{2}
\]
Either orientation can be used, with its properly transposed crossing exponent array. For example caps \(O(q^{-7/4})\) give \(O(q^{-1/4})\) with the original normalized endpoint weights. This estimate includes the \(\xi=0\) term in the average and its proof does not choose the amplitudes after seeing \(\xi\).

## 2. Geometry of two sources at the same mark

Set \(A=G_1-G_2\). On the live chart eliminate \(g\) to obtain the plane equation
\[
\begin{split}
 F_h(r,s)={}&A(rs-P_1)(rs-P_2)\\
 &+h[(r-J_1)(s-K_1)(rs-P_2)-(r-J_2)(s-K_2)(rs-P_1)]=0 .
\end{split}
\tag{3}
\]
Both actual midpoint squares over it are
\[
    M_1^2=(g/r-\kappa-r^2/4)/3,\qquad
    M_2^2=((g-t)/s-\kappa-s^2/4)/3,\qquad
    g=G_1+\frac{h(r-J_1)(s-K_1)}{rs-P_1}.
\tag{4}
\]
In particular the passage back to the raw target has degree at most four. These are actual quartet coordinates, not a new test variable in the original weights.

If \(P_1\ne P_2\), put \(a=h(r-J_1),b=h(r-J_2)\). The coefficients of \(F_h\) in descending powers of \(s\) are
\[
 r(Ar+a-b),\quad
 -Ar(P_1+P_2)-a(P_2+rK_1)+b(P_1+rK_2),\quad
 AP_1P_2+aK_1P_2-bK_2P_1 .
\]
Over the algebraic closure of the generic \(h\) field they have no common zero in \(r\). At \(r=0\) the linear coefficient is \(h(J_1P_2-J_2P_1)\ne0\). At the other candidate \(r=h(J_1-J_2)/A\), the constant coefficient is \(AP_1P_2+O(h)\) at \(h=0\). For a nonsquare discriminant, put \(r=hR\), \(B=J_1P_2-J_2P_1,\ D=J_2-J_1\). The discriminant divided by \(h^2\) starts at \(h=0\) with
\[
 (-AR(P_1+P_2)+B)^2-4AP_1P_2R(AR+D).
\]
As a quadratic in \(R\) its leading coefficient is \(A^2(P_1-P_2)^2\) and discriminant \(16A^2P_1P_2J_1J_2(P_1-P_2)^2\ne0\). Formal lifting of its simple roots yields simple roots of the actual discriminant. Thus the primitive quadratic (3) is geometrically irreducible over the generic \(h\).

If \(P_1=P_2=P\), cancel the excluded \(rs-P\) in (3). The remaining equation is
\[
 A(rs-P)+h[r(K_2-K_1)+s(J_2-J_1)]=0 .
\]
It is the graph of a nonconstant fractional linear function for generic \(h\) (the determinant at \(h=0\) is nonzero), hence again irreducible.

In either case the point at \(r=0\) has \(s=s_0=-AK_1K_2/[h(K_2-K_1)]\), with \(r\) a local parameter. There \(g=G_1-h- AK_2/(K_2-K_1)\), generically nonzero; \(M_1^2\) has a simple pole and \(M_2^2\) is a unit (leading \(-s_0^2/12\) at \(h=0\)). At \(s=0\) exchange \(r,s\) and \(J_i,K_i\) and replace \(g\) by \(g-t\) to get the interchanged valuations. The two classes in (4) are therefore independent even over the algebraic closure of the generic \(h\) field. The raw lifted curve is geometrically integral, and it has bounded degree and genus. All live gap/chart denominators define proper cuts on the generic base: there are no constant \(r\) or \(s\) components, and \(rs=P_i\) is proper by (3) or the cancelled equation. The same proof works in positive characteristic \(>3\).

## 3. Every nonprincipal crossing mode has a private point on this very curve

For each slot in \(F\) and each signed source \(z\) use the factor basis
\[
           b-z,\qquad Q(b,z)=b^2+bz+z^2+\kappa,\quad
           f(b)-f(z)=(b-z)Q(b,z).
\]
This is an invertible triangular change of exponents modulo any character order. The literal factor vanishes at \(b=z\); for \(Q\), choose either root, different from \(z\), of \(Q(b,z)=0\). All are simple and have score \(f(z)\). All these roots for distinct signed sources are distinct by score privacy. We prove that every chosen frozen value \(w\) of the corresponding **unsigned** target slot meets the generic same-\(h\) curve transversely, and away from every other crossing zero and every gap pole.

First freeze \(X=w\) or \(Y=w\). Now \(g=g_w(r)\) is a monic cubic and the lower midpoint comes from the single quadratic in (4). For \(P_1\ne P_2\) put \(r\to\infty\), \(s=z/r\) in the equation \(H_1=H_2\). The coefficient equation at order \(r^2\) is
\[
        (z-P_1)/K_1=(z-P_2)/K_2 .
\]
Its simple solution is \(z_* =K_1K_2(J_1-J_2)/(K_2-K_1)\), nonzero and distinct from both products. Consequently there is a formal branch with \(s=z_*/r+O(r^{-2})\); on it \(h=H_1=H_2\) has a pole of order 2. The other upper target raw value grows as \(r\), while both lower raw values grow as \(r^2\), by (4). They do not hit any other fixed crossing identically on this branch.

For equal \(P\), cancelling the common \(rs-P\) in \(H_1=H_2\) instead gives
\[
 (g_w-G_1)(r-J_2)(s-K_2)=(g_w-G_2)(r-J_1)(s-K_1).
\]
Its linear solution in \(s\) has leading \(s\sim u r,\ u=(K_2-K_1)/(J_1-J_2)=K_1/J_2\); \(h\sim r^3\). Both lower raw coordinates grow: cancellation of the order-\(r\) term of one would imply \(u^3=1\), by comparing \(M_2^2/r^2=(1/u-u^2/4)/3+O(r^{-1})\) with \(s^2/(4r^2)\). This includes the case in which the *midpoint* leading coefficient is zero but both raw values still have nonzero leading terms. Freezing a lower slot is the transpose, using \(g-t\); the equal-product mirror condition becomes \((J_1/K_2)^3\ne1\).

For transversality in the unequal case the simple coefficient equation gives a nonzero partial derivative in \(s\) of the cleared equation at the generic point of the branch. In the equal case the coefficient of the linear \(s\) equation is nonzero there. Work in the target coordinates \((w,r,s)\) on the unramified part of the remaining midpoint lift (the midpoint is not identically zero on the exhibited branch; for the equal-product case see the direct check below). On the equality surface one may solve for \(s\) étale-locally. With \(w\) fixed, the map to \(h\) is separable by its pole of order 2 or 3, prime to the characteristic. Equivalently the two differentials of the equality and the prescribed \(h\) cut are independent in the \((r,s)\) directions. Thus on the generic level curve the factor \(b-z\), or the chosen simple root of \(Q\), has valuation 1. The other factors are units: in its slot this is score privacy and the simple-root check; in the other slots this follows from the asymptotic growth.

**Direct midpoint check in the equal-product case.** If the rational \(s(r)\) gives zero midpoint identically, its polynomial identity as above forces \(s(r)=u r+d\). Its defining equation implies that, for
\[
 P_{12}(r)=(r-J_2)(u r+d-K_2),\qquad
 P_{21}(r)=(r-J_1)(u r+d-K_1),
\]
one has \((g_w-G_1)(P_{12}-P_{21})=(G_1-G_2)P_{21}\). The left has degree at least 3 unless \(P_{12}=P_{21}\); the right has degree 2 and is nonzero. This is impossible. The analogous argument applies to the transposed branch. Thus the derivative argument indeed uses a nonzero midpoint at the generic point of all four branches.

All exceptional specializations in \(h\) are bounded in number, rather than merely density zero: the base, quadratic lifts, chosen private crossing equations, denominators and two-by-two Jacobians in the proof have uniformly bounded degrees. Generic geometric irreducibility can be specialized by the bounded-degree reducible-form equations after elimination; the existence of the indicated transverse private point is a constructible bounded-complexity property by elimination (and the displayed branches exhibit it on the geometric generic fibre). The bad subset of a line is then finite of bounded degree. This argument also permits several fixed-degree deletions: intersect the integral curve with them, which either removes it entirely or deletes boundedly many points. In particular the private point need not itself lie in the summation open; nontrivial monodromy there persists on any nonempty open.

For the ratio of two source phases, any nonzero linear/curvature exponent has the private simple point just proved. It follows that its rank-one Kummer sheaf is geometrically nontrivial. On the normalized complete curve with the finitely many ramification/chart points removed, the tame conductor is bounded independently of character order. Compactly supported top cohomology vanishes by nontriviality; the trace formula and [Deligne, Weil II, §3.3](https://www.numdam.org/item/PMIHES_1980__52__137_0/) give (1), with bounded discarded point counts. This is the usual curve Riemann-hypothesis estimate, not a character estimate on a sparse set of chosen integral targets.

## 4. Weighted Haar, exact bad-pair prices, and limits

Use Cauchy on the target with its actual squared \(\ell^2\) norm \(\le\epsilon_\beta\). Complete **only the resulting unweighted nonnegative target square**. Additive orthogonality in the actual \(\xi\) gives exactly \(H_1=H_2\), not a different horizontal mark per shore and not \(H_1=H_2=0\). For each two-source pair sum (1) over \(h\), using \(O(q)\) at the \(O(1)\) exceptions. This is \(O(q^{3/2})\).

Here is the cost of the nongeneric source pairs, without any uniformity assumptions beyond the stated two-slot atom caps.

* Distinct source label triples \((J_i,K_i,G_i)\), on the live gaps, always give \(O(q^2)\) total completions. Indeed \(H_1-H_2=0\) in \((r,s,g)\) is a nonzero polynomial after clearing the live denominators. Were it identically zero, its coefficients of \(g\) first give equality of the two rational gap factors. Their restrictions at \(r=0,s=0\) read \(K_i/(s-K_i)\) and \(J_i/(r-J_i)\), hence \(K_1=K_2,J_1=J_2\). The constant term then gives \(G_1=G_2\). For a nonzero polynomial there are \(O(q^2)\) zeros before the at-most-four midpoint lifts. When \(A\ne0\) the explicit (3) also gives \(O(q)\) per \(h\) (its \(r^2s^2\) term is \(A\)).
* All failures of the score privacy and noncritical gates have \(|\alpha|\otimes|\alpha|\)-mass \(O(q\epsilon_\alpha)\). A fixed root value, score value, directed gap or directed score has \(O(q)\) possibilities in a pair of raw slots; a self-alias between two source slots, including \(f(a)=\pm f(b)\), likewise has \(O(q)\). Cross-source aliases condition on one row before using the two-slot cap on the other. The exceptional equal-product slopes are contained in a fixed list of at most three possible opposite gaps, again condition first on one row. This also pays gap zero, same gap, and \(G_1=G_2\) in the generic gates. No estimate of the multiplicity of \(P\) alone is used.
* Identical label triples have mass \(O(\epsilon_\alpha)\), not \(q\epsilon_\alpha\): for a given \(J\ne0,G\), the upper actual raw pair has at most two possibilities since \(f(x)-f(x-J)=G\) is quadratic. Pairs with \(J=0\) are outside the live graph. There are \(O(q^3)\) target completions for these potential diagonals, which also covers different raw tuples with the same label triple. No unjustified subtraction of a raw diagonal is made.

Taking these absolute row Gram costs and multiplying by \(\epsilon_\beta\) proves (2). The same argument yields a correlation upper for two different exponent masks if both are fixed and at least one source's mask is nontrivial: among generic pairs any nonzero exponent remains private. If one lets the tester or weights depend arbitrarily on the selected \(\xi\), the displayed equality after Cauchy no longer follows.

The theorem concerns the literal unreversed \(H\) paired with original raw/score crossing masks at the **same** named finite prime. An already selected old mixed word need not be this kernel. It also does not give cancellation relative to the \(1/q\) raw positive density at a particular prescribed \(h\) for thin rosters; (2) is an upper in its stated Haar normalization. No coherent lower and no unrestricted scalar theorem follows.

[Exact fixture](https://github.com/Su-long-ai/math/blob/a41ae271279e0229f632275bbcd9528b111ee898/experiments/check_support_equal_horizontal_crossing_gram.js): three actual integral triples of quartets (including nonpure cubics) have distinct exact horizontal values that agree at a named actual prime, and a fourth pair has equal source gap products. Completed receiver points and checked Fourier sums, when reported, refer to the finite field only.

The fixture completed (3{,}990{,}255) target tuples before crossing-unit cuts and retained (3{,}302{,}528); for actual receiving primes (1453,907,263), the true common nonzero labels are (846,674,89). The equal-product fixture has (q=1009). These finite checks illustrate the chart and sum, not the generic conductor argument.
