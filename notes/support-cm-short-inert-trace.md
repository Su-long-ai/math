# A true inert critical-value prime for the fixed-CM Abel trace, with short common calibration

**Unrestricted scalar \(E_8\) OPEN.** This supplies a genuine additional true prime, not its name-price. It keeps the old real four-curvature marks and the actual fresh split CM contact; the new independent prime is **inert in that same actual moving quadratic field**, where an exact calibrated Abel trace reduces to \(2\) (but does not equal \(2\) over \(\mathbb Q\)). A single polynomial-height calibration works for the whole retained positive mass, and its two coefficients may both be chosen in a box of side \(Q^{3/4+\epsilon}\) when the extra prime has size \(Q\). This is not a claim about the uncalibrated trace or about primes selected after an arbitrary complete finite-field model.

## 1. The true trace-critical fibre and its quadratic field

Use the old stock of [fixed-CM true contacts](support-unary-curvature-fixed-cm.md), on the literal \(X=N_E/s,\ U=N_F/s\), with \(X,U\ne0,\pm1\) distinct. Write \(r\) for its actual fresh contact and \(h_1,h_2\) for its actual two canonical horizontal places. Apply the same rational map to both actual abscissae:
\[
                 X'=\frac{X}{aX+b},\qquad U'=\frac{U}{aU+b},
                 \qquad b\ne0.
\]
Equivalently \(1/X'=a+b/X\), and likewise for \(U\). We still use the fixed curve \(Y^2=x^3-x\) at the new rational abscissae. Denote its two resulting global classes by \(d'_E,d'_F\), and write \(\mathcal T'\) for the [exact addition trace](support-cm-abel-trace-price.md). At an odd prime where the input pair is distinct and nonzero, the map of native \((a,b)\), \(b\ne0\), to ordered *distinct nonzero* output pairs \(X',U'\) is one-to-one and onto once the two output denominators are required nonzero. This follows by solving the two linear reciprocal equations.

Write \(A=X'+U',\,B=X'-U'\) and \(T=\mathcal T'\). The curve \(T=2\) has the nonsingular genus-one model
\[
                 ((A+4)B)^2=A(A-2)(A+2)(A+4)
\]
at every prime \(q>3\). The four roots are simple; the open set removing \(B=0\), all branch values \(X',U'\in\{0,\pm1,\infty\}\), and \(A=-1\) drops only boundedly many points. In particular this is a geometrically integral curve with \(q+O(\sqrt q)\) live points by Weil. In the actual quadratic product field \(K_0'=\mathbb Q(\sqrt{d'_E d'_F})\), put \(K=(X'U'+1)/(X'-U')\). The conjugate addition abscissae have sum \(T\) and product \(K^2\), so
\[
 [d'_E d'_F]=[T^2-4K^2]
  =\left[2(AT+2)((T-2)A-2T)((T+2)A+2T)\right].
\]
Indeed \(X'U'=A(TA+2)/(2(A+2T))\) on this chart, and the common denominator of the discriminant is \(A(A^2-4)(A+2T)=(A+2T)^2B^2\), a square. The squareclass identity is used only where these divisions have units, which at the native critical fibre means additionally discarding the bounded set \(A\in\{0,\pm2,-4\}\). For \(T\equiv2\bmod q\) the remaining numerator is \(-64(A+1)^2\). Hence if \(q\equiv3\bmod4\), \(q\) is unramified and **inert** in the actual \(K_0'\). The two actual points then have opposite Frobenius signs at this same place, not merely unequal rational \(x\)-values. All facts are statements about the real rational functions evaluated at the given real octet and chosen calibration.

## 2. Short calibration boxes from a complete curve estimate

Take a genuinely independent prime bank \(q\asymp Q=n^\lambda\), \(q\equiv3\bmod4\), with \(\lambda>0\) fixed. It need not use any of the old scales. (The \(q\) here is *not* the already supplied weak closing mark.) Each fixed true input record has at most \(O(1)\) bad primes of this bank due to its old chosen names or to nonzero polynomial-height numerators/denominators of \(X,U,X-U\). Put \(L_0=\lfloor Q^{3/4+\epsilon}\rfloor\) for a fixed \(0<\epsilon<1/4\), and allow \(1\le a,b\le L_0\). All constants can depend on fixed \(\lambda,\epsilon\).

Use the complete exponential sum of the live \(T=2\) curve in coordinates \((a,b)\). Every nonzero additive Fourier mode is \(O(\sqrt q)\), uniformly in the input \(X,U\) after the above exclusions. Indeed \((a,b)\) are independent linear combinations of \(R=1/X'\) and \(S=1/U'\). On the curve before the branch points are removed, \(R,S\) have private simple poles at \((X',U')=(0,-1),(-1,0)\) respectively. For example the affine equation
\[
 F=(X'+U')(X'U'-1)-(X'-U')^2=0
\]
has \(\partial F/\partial U'=1\) at \((0,-1)\), so \(X'\) is a uniformizer there and \(1/U'\) is regular. Thus any nonzero linear combination of \(R,S\) has a simple pole and cannot be Artin--Schreier trivial. The degrees and number of its poles are bounded. The complete [Weil--Bombieri curve bound](https://arxiv.org/pdf/1309.1726#page=7) gives the asserted estimate, with removal of only \(O(1)\) points. This use is on the smooth projective normalization: the affine cubic is geometrically integral by the explicit nonsquare quadratic in \(B\) over the \(A\)-line.

Complete the product of two interval indicators modulo \(q\). Their normalized complete Fourier \(\ell^1\) norms are \(O(\log q)\), also if either interval is modulated by an arbitrary real linear phase (the geometric progression bound summed over distances to the nearest spectral point). The same holds because \(L_0<q\) for all sufficiently large \(n\). We get
\[
  \#\{(a,b)\in[1,L_0]^2:\text{live }T'\equiv2\bmod q\}
          =\frac{L_0^2}{q}(1+O(q^{-1/2}))+O(\sqrt q\log^2 q).
\]
A forbidden congruence \(v_1 a+v_2 b\equiv c\bmod m\) in a genuinely different prime, with \((v_1,v_2)\not\equiv(0,0)\), costs its box main term \(\ll (L_0^2/m+L_0)/q\) and \(O(\sqrt q\log^2 q)\) error. Expand its indicator in additive frequencies modulo \(m\) with total coefficient \(\ell^1=1\), and use the modulated interval estimate above; no product box of side \(mq\) is needed.

In particular require \(b\) a unit at both real canonical \(h_i\), so each old point stays at \(T_2\) with its **exact old** pole order of the doubled point. The two names can coincide; only a bounded number of linear exclusions is used. At the actual fresh \(r\) where \(X\equiv U\ne0\), restrict \(b\ne0\) and the common calibrated output to be finite, not \(0,\pm1\), and of order \(>H_r\). At that prime a forbidden output is one linear congruence \(aX+b\equiv c\) and the total number of such disallowed values is \(O(1+H_r^3)\) by the multiplication-by-\(m\) degrees, as in the fixed-CM note. Require \((1+H_r^3)\log^2Q=o(Q^{2\epsilon})\) and \(H_r^3=o(r)\). The total errors and main loss are then \(o(L_0^2/q)\) and the *same calibrated* points still coincide at a real place of the common fresh \(r\), with the class field split and the exact trace pole. We can also impose both calibrated point orders \(>H_q\) at the new prime \(q\) if \(H_q^3=o(Q^{1/2+2\epsilon})\): each excluded \(X'\) or \(U'\) gives only \(O(1)\) other outputs on \(T=2\), so removes \(O(H_q^3)\) target points even in the short box. One may take strictly positive powers of \(n\) in both order requirements.

Finally discard all exact \(\mathcal T'=2\) **before choosing a global calibration**, without assuming the rational input pairs are generic. For each fixed pair \(X,U\) the map between rational \((a,b)\) and unequal nonzero output \((X',U')\) is invertible by the two reciprocal equations. The exact trace receiver at \(T=2\) has \(L=M^{o(1)}\) rational output pairs of the allowed polynomial height, uniformly in this fixed real input. These are only \(L=o(L_0^2/q)\) calibration pairs per record, even if all could hit every \(q\). Alternatively, for any **already fixed** calibration, the exceptional actual records cost \(Ln^2\) globally by [the two-root trace receiver](support-cm-abel-trace-price.md), so for \(Q<n^{3+\delta-\eta_0}\) one can allow the entire bank as false labels and still pay them at \(o(T)\). The argument per input works without that upper restriction when \(\lambda\) is any fixed polynomial exponent.

## 3. Genuine original positive stock with simultaneous split and inert places

Retain the already established \(T/L\) mass of exact actual original octuples with their old canonical names and true fresh \(r\). A single record has only boundedly many of those measured names by the older nonzero exact attachments. For every such record and all but \(O(1)\) genuine \(q\)'s of the new bank, §2 provides \(\gg L_0^2/q\) calibration pairs with all stated independent old masks and the **same** real critical trace congruence plus field inertia. Summing the actual \(q\)-bank returns \(\gg L_0^2/\log Q\) pairs/names per raw record. Pigeonhole the one global integer calibration \((a,b)\) among \(L_0^2\) choices. On the resulting genuine \(T/L\) positive mass all old four curvature marks, the actual split high-order \(r\)-contact of the newly calibrated points, and the true inert prime \(q\mid\operatorname{num}(\mathcal T'-2)\) occur on the same physical record. At our \(q\), \(T'\) is finite and \(\mathcal T'-2\ne0\) exactly, so its new successful prime names have bounded multiplicity by a genuine polynomial-height integer. Its moving quadratic field is nontrivial by the actual inertia. Removing the case where either individual global class is trivial again costs \(Ln^4\) now that all named factors attach, via the uniform fixed-CM twist count with the invertible calibration, so the two global nontrivial eigenspaces may be retained as well.

For example if \(M\asymp n^2\), the new \(Q\) can lie genuinely above \(M\), with fixed exponent \(2<\lambda<8/3\) and calibration coefficients below \(M\), by choosing \(\epsilon\) sufficiently small. The only change to the receiver is the rational inversion \(X=bX'/(1-aX')\), so any supplied generic exact calibrated trace still costs at most \(Ln^2\) globally. The labels in this theorem are adaptive, and choosing the calibration does **not** price the number of possible trace values or prime names. In particular neither the calibrated critical value \(2\bmod q\) nor its negative quadratic sign asserts that an early unmodified trace has an inert ramifier.

[Regression](../experiments/check_support_cm_short_inert_trace.js) checks the complete finite-field critical fibre, the two-private-pole derivative, the quadratic discriminant and inertia, and the actual calibration/reciprocal readback for true signed cubic records, without simulating a supercritical excess.
