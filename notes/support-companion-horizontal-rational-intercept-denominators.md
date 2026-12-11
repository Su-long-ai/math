# A true denominator receiver for the zero-raw-sum intercept of a rational companion line

This is a different aperture from [the primitive direction height](support-nonpure-rational-companion-lines-norm-quotient.md). A line of very large primitive direction height may have an integral intercept in the chart below. The receiver uses a menu of **ordinary reduced denominators**, selectable after the exact true gap, not after the full vertex. It does not assume that original excess octets supply a menu or even a companion line.

Work in the integral depressed chart \(f(X)=X^3+\kappa X\) and put the two negative-side slots into signed coordinates. Thus actual \(x\) belongs to four prescribed signed copies of the same original set of at most \(n\) integers, each of height \(O(M)\), and the exact gap is \(c=\sum_i f(x_i)\ne0\). Discard repeated physical roots and same-shore centered pairs by the usual properness ledger. Put \(L=M^{o(1)}\).

Suppose \(x+\mathbb Q u\) lies on the score fibre of \(c\), with primitive integer nonzero \(u\) and \(\sigma=\sum_i u_i\ne0\). Let \(b=\sum_i x_i\). The unique intersection of the line with the zero-raw-sum section is
\[
      y=x-(b/\sigma)u,\qquad \sum_i y_i=0,\qquad \sum_i y_i^3=c .
\]
Its least positive ordinary common denominator is
\[
             R(y)=\frac{|\sigma|}{\gcd(|\sigma|,|b|)} .\tag{1}
\]
This follows from the primitivity of the whole \(u\), not from any individual direction coordinate being invertible. Directions with \(\sigma=0\) are already paid at the fifth scale by the three rational Fermat lines (the preceding note).

**Receiver.** For each exact \(c\), give any list of at most \(J\) positive integers. The number of original octets with one physical vertex on any of these affine lines and with \(R(y)\) in its list is \(L(1+J)n^5\); lists can have arbitrary entries, and there is no imposed height bound on \(u\) or its rational motion parameter. In particular \(R(y)=1\), an arbitrary one-value function of the exact \(c\), or \(R(y)\mid |c|\) each costs \(Ln^5\). The same proof bounds each retained nonexceptional four-root fibre by \(LJ n\).

## 1. An exact intercept has at most six affine score lines

For a rational \(y\) with zero raw sum and nonzero cubic score, every pair sum is nonzero: a zero pair sum forces the other pair sum zero and hence all cubes cancel. Directions \(v\in\mathbb P^3\) of lines through \(y\) in its true score fibre must solve
\[
  \sum_i v_i^3=0,\qquad
  \sum_i (3y_i^2+\kappa)v_i=0,\qquad
  \sum_i y_i v_i^2=0. \tag{2}
\]
The middle condition defines a plane: if the vector of coefficients is zero, all \(y_i^2\) are equal and zero raw sum forces zero cubic score. The plane cannot contain any of the three rational Fermat lines. Indeed, for the rational line pairing \(\{i,j\},\{k,l\}\) it would have \(y_i^2=y_j^2,\ y_k^2=y_l^2\). The nonzero pair sums force \(y_i=y_j,\ y_k=y_l\); zero raw sum then forces \(y_i=-y_k\), yielding score zero. The rational-line catalogue is the one checked in the preceding note.

So the section of the Fermat cubic by this plane has no rational linear factor, and hence is irreducible over \(\mathbb Q\). This does not assert absolute irreducibility; it suffices as follows. If the section and the restricted rational quadratic in (2) shared any geometric component, its Galois orbit would give a rational common factor of degree at most two. That contradicts rational irreducibility of the cubic. The restricted quadratic is not zero: at least three \(y_i\ne0\), since one or two nonzero entries with sum zero give cube sum zero. Thus its diagonal quadratic form has rank at least three and cannot be divisible by the linear equation of the plane (a product of two linear forms has rank at most two). Bézout on the plane gives at most six geometric, in particular rational, directions.

## 2. Integral physical vertices automatically bound the relevant denominator

This ensures the divisor factors below are genuinely subpower in \(M\), even if the supplied menu lists arbitrarily large integers. For the original proper integer \(x\), the middle form in (2) with \(y\) replaced by \(x\) likewise defines a plane and the restricted quadratic is nonzero; distinct physical roots allow at most one zero raw slot (before taking signs), so the rank is at least three. A rational direction line contained in this plane again requires two paired absolute-value equalities. Same-shore matching is impossible by properness. A cross-shore matching can only put each actual raw root opposite to its paired original root on the other shore, since raw equality is excluded. There are only \(O(n^2)\) physical vertices in the union of the two such patterns, regardless of \(c\), and their partners are at most \(Ln^2\). Pay that exceptional union directly by \(Ln^4\).

For any other \(x\), its direction plane has no rational Fermat line. The same rational irreducibility/rank argument gives a zero-dimensional intersection of degree at most six. Moreover its equations have coefficients \(O(M^2)\). For an elementary height bound on each rational \(v\), use an affine chart \(v_i=1\) and eliminate another coordinate from the linear equation (a nonzero coefficient in another slot exists since the chart has a solution). This gives two polynomials of degree at most three and two in two variables with integral coefficients of size \(M^{O(1)}\) after clearing the fixed-degree powers of the eliminated coefficient. Their zero set is finite. For either variable eliminate the other by the resultant. The resultant is nonzero, since there is no common curve; when a polynomial has degree zero in the eliminated variable the ordinary resultant is just the appropriate power, and both cannot be independent of that variable and have a common root. Its fixed degree and determinant size give coefficient height \(M^{O(1)}\). The rational root theorem (after removing a possible factor of the variable for a nonzero rational root) bounds the numerators and denominators of the two surviving coordinates by \(M^{O(1)}\). Reconstruct the eliminated coordinate, and make the direction vector primitive integral. Thus every rational direction at every nonexceptional physical \(x\) has height \(M^{O(1)}\); consequently (1) supplies the same bound on \(R\). This argument **does not** give the much smaller height required by the \(H^{4/3}\) receiver.

## 3. Pay the actual gap populations, not all possible gaps

At fixed permitted \(c,R\), set \(z=Ry\in\mathbb Z^4\). Then \(\sum z_i=0\) and
\[
          -3(z_1+z_2)(z_1+z_3)(z_2+z_3)=R^3 c .
\]
The RHS is nonzero of polynomial height by §2. Each ordered triple of linear factors is determined among \(L\) signed divisor triples; the map to \((z_1,z_2,z_3)\) is invertible over \(\mathbb Q\) and \(z_4\) is fixed by its sum. Thus there are at most \(L\) candidate \(y\), each with at most six lines by §1. On an affine line select any slot of nonzero velocity; at most \(n\) true roots occur in that slot, and the remaining slots are uniquely determined. This bounds the whole actual unmarked vertex union by \(LJ n\) at fixed exact \(c\). If \(q_c\) is the physical opposing population, summing \(LJn q_c\) gives \(LJ n^5\) since \(\sum_c q_c\le n^4\). The directly paid crossed exceptions and the \(\sigma=0\) directions give the stated optional \(+1\). Either orientation of the physical octet only doubles the bound.

A check on nonpure genuinely off-diagonal behavior uses \(\kappa=-666\) and signed \(x=(1,21,-25,-10)\), \(u=(1,12,-9,-10)\) from the preceding note. The old actual \(c\) is \(1295\), \(b=-13,\ \sigma=-6\), so the least denominator is \(6\), not a divisor of \(c\). Explicitly \(6y=(-7,-30,-33,70)\); the three factors are \(-37,-40,-63\) and the displayed product equals \(6^3c\). Thus divisibility \(R\mid |c|\) is a **receiver condition**, not a formal identity. The example has true positive original roots and preserves the exact old gap for all rational points on the line.


## 4. The actual intercept prime factors have an original-stock ledger

For each of the three unordered pair matchings, use notation
\[
 r=x_i+x_j,\quad s=x_k+x_l,\quad X=x_i-x_j,\quad Y=x_k-x_l,\quad K=rX^2+sY^2 .
\]
By properness every \(r,s\ne0\). If any actual \(K=0\), exactly the binary divisor argument of the diagonal case pays \(Ln\) original vertices per \(c\), with **no supplied line**: \(4c=r^3+s^3+4\kappa(r+s)\) fixes \(r,s\) up to \(L\), and given \(x_i\) the identity \(K=0\) fixes \(Y\) up to sign. So that union is paid at \(Ln^5\). On its complement set
\[
                    G(x)=\prod_{\text{three matchings}}rsK\ne0 .
\tag{3}
\]
This is one fixed polynomial of size \(O_f(M^{15})\) on the original signed raw roots.

For any primitive off-diagonal direction \(u\) at this \(x\),
\[
                     |\sigma| \mid 3G(x)^3,\qquad R(y)\mid 3G(x)^3 .
\tag{4}
\]
To see this, fix \(p^e\mid\sigma\). From \(\sum u_i^3=0\) and \(\sum u_i=0\bmod p^e\) one gets
\[
                3(u_1+u_2)(u_1+u_3)(u_2+u_3)\equiv0\bmod p^e .
\]
For \(t=\lceil(e-\mathbf 1_{p=3})/3\rceil\), one of these pairs and also its complementary pair have zero sum mod \(p^t\); use that corresponding matching, with \(u\equiv(U,-U,V,-V)\bmod p^t\) in that ordering. The case \(t=0\) is immediate. Otherwise at least one of \(U,V\) is a \(p\)-unit by primitivity. The two other Taylor equations give \(rU^2+sV^2=0\) and \(rUX+sVY=0\bmod p^t\). For the latter we can divide the derivative coefficient by 3 since \(3\sum x_i^2u_i=-\kappa\sigma\) and \(t\le e-\mathbf 1_{p=3}\). Squaring the last identity gives
\[
 rU^2 K=(rUX)^2+rsU^2Y^2
             \equiv sY^2(sV^2+rU^2)\equiv0\bmod p^t
\]
and likewise \(sV^2K\equiv0\). Hence \(p^t\mid rsK\), proving (4).

In particular an independent average over \(P\) actual primes captures \(\le L/P\) of any fixed nonnegative original-octet mass in this clean population if capture requires that prime to divide \(R\), even if both the line and its denominator selection depend on the chosen prime. Charge each original record only at the prime divisors of its true nonzero \(3G(x)\); do not replace the physical original weights by signed sums. This is not an assertion about weights assigned afresh depending on the prime or about a prime forced to divide another line parameter.

There is an exact improvement at a selected \(p>3\) on the signed-injective uncentered chart where all \(x_i\pm x_j\) for \(i\ne j\) are \(p\)-units. If \(b=\sum x_i\) is a \(p\)-unit, any \(p^e\mid R\) forces
\[
      p^e\mid K \quad\text{for a unique matching modulo }p. \tag{5}
\]
Indeed
\(3K=4c-b^3-4\kappa b+3brs\).
For instance \(K_{12|34}-K_{13|24}=b(x_2-x_3)(x_4-x_1)\), and the other differences permute indices, so at most one \(K\) is zero mod \(p\). If two of the three Fermat matching factors of \(u\) vanished mod \(p\), the preceding Taylor argument with unit \(r,s\) would force two \(K\)'s zero. Thus only one such factor vanishes, and it vanishes modulo the full \(p^e\) by the displayed product. Use the same Taylor argument to depth \(e\), with unit \(r,s\). Given the actual \(b,c\), the pair-sum \(r\) therefore satisfies one quadratic mod \(p^e\), with at most two solutions if its discriminant \((r-s)^2\) is a \(p\)-unit; no nonsingular lift is claimed otherwise. If \(p\mid b\), the weaker mod-\(p\) matching still gives \(p\mid K\), so \(p\mid c\) is required as well. Neither case makes the menus in §3 automatic from an unrestricted original octet.


The full-depth divisibility in (5) in fact needs no condition on \(b\bmod p\), if uniqueness is relaxed as needed. When \(b=0\) the actual intercept has \(R=1\); otherwise write \(a=v_p(b)\), \(m=v_p(\sigma)\) and \(e=v_p(R)=m-a>0\). For the three pair-sum factors of the Fermat direction, let \(w_j\) be their valuations truncated at \(m\); their sum is at least \(m\). At most two \(w_j\) are positive: all three matching sums zero modulo the odd prime would force all \(u_i=0\bmod p\). At depth \(w_j\), exactly the matching Taylor argument above with unit original \(r,s\) gives \(w_j\le v_p(K_j)\). Since the difference of any two true \(K_j\)'s is \(b\) times a \(p\)-unit on this chart, at most one \(w_j>a\). Consequently \(\max_j w_j\ge m-a=e\), and some true \(K_j\) is divisible by \(p^e\). If \(e>a\), the matching is unique modulo \(p^e\), \(p^a\mid c\), and \(3b rs\equiv b^3+4\kappa b-4c\bmod p^e\) fixes the pair product modulo \(p^{e-a}\). The two-root conclusion at that depth still requires a unit discriminant. If both original vertices also have the same actual raw sum modulo \(p^e\), their nondegenerate pair-sum residue menu is the same; matching raw sums or denominator divisibility is a hypothesis, not supplied by this identity.


## 5. A native \(p\mid c\) price and the actual curvature of the supplied two-chord conic

There is also a direct **per-prime** price that does not treat the native mark \(p\mid c\) as independent of (3). Let \(p>3\) and use the standard cleaned physical alphabet \(A_p\): delete roots in any accidental residue collision \(a\equiv\pm b\bmod p\) with \(a\ne\pm b\) as integers. Over \(P\) actual primes of polynomial height, the average deletion is \(Ln^2/P\), by the ordinary prime divisor count on \(a\pm b\ne0\). Exact integer sign pairs need not be deleted; each residue now has at most two physical lifts. On four-root vertices with no repeated or exact antipodal pair, all \(x_i\pm x_j\) in the signed coordinates are \(p\)-units. The excluded vertices with an exact antipodal or repeated pair and \(p\mid c\) may themselves be counted by \(O(n^2)\): choose the true root of that pair and one other true root, and the last root is prescribed by a cubic mod \(p\), with at most three residues and at most two lifts per residue.

For a clean four-root vertex with \(p\mid c\), if \(p\mid R\) then one true \(K\) is zero mod \(p\) by §4. More broadly all vertices with **any** \(K=0\bmod p\) satisfy the same following price, without supplying a line. If \(b=r+s=0\bmod p\), the unit \(r=-s\) and \(K=0\) imply \(X^2=Y^2\bmod p\); since \(p\) is odd the second pair is the negative of the first pair up to order, contradicting the clean chart. Thus \(b\ne0\bmod p\) and the true identity for \(4c\) gives
\[
                       r^2-rs+s^2+4\kappa=0\bmod p .
\]
For any two actual roots in the first matched pair, there are at most two \(s\) mod \(p\), then at most two \(Y\) mod \(p\) from \(sY^2=-rX^2\); recovering the two remaining residues and then true roots costs only an absolute constant. Three matchings therefore give \(O(n^2)\) marked actual vertices for each clean physical \(p\). The original opposing exact gap multiplicity is at most \(Ln^2\) per vertex. Thus this bad substock costs **\(Ln^4\) original octets per native \(p\)**, including its bounded nonclean pair exceptions. This can be subtracted on any nonnegative weighting bounded by one (or in absolute variation for bounded signed weights). In a genuine native stock of size \(\gg T/P\), \(T\gg n^{5+\delta}/L\) and \(P\le n^{1+\beta}\) with \(\beta<\delta\), the price is power-small. It makes no comparable claim about a tiny net signed difference or about restoring deleted roots at a prime where the deletion is large. At \(\kappa=0\) and \(p\equiv2\bmod3\) there are **no** clean such vertices, since the unit ratio \(r/s\) cannot solve \(z^2-z+1=0\bmod p\).

One can now evaluate the second Taylor coefficient on the **actually supplied** [canonical two-chord conic](../checkpoints/original-native-and-real-conservative-chord-deformation.md#1-one-rational-parameter-accounts-for-all-original-marks-including-their-multiplicities), not an imagined affine motion. In the clean surviving native stock, for either chosen cross-shore matching the true \(r,s,X,Y,K=rX^2+sY^2\) are all \(p\)-units. The canonical shifts at a nonzero \(p\)-adically small \(t\) are
\[
 D=1-2rXt+rKt^2,\qquad U=-sY^2t/D,\qquad V=Y(rXt-rKt^2)/D .
\]
(The excerpt uses its matched cross-shore coordinate convention, where the two chord midpoints are \(X,Y\).) Exactly,
\[
 rXU+sYV=-rU^2-sV^2,\qquad r(U/t)^2+s(V/t)^2\equiv rsY^2K\not\equiv0\bmod p .
\]
Hence the actual normalized second coefficient is a \(p\)-unit and the defect from its linear tangent has valuation exactly \(2v_p(t)\), even when the conic preserves the original gap and all of its old prime powers. In particular, at that same original prime, making the conic arbitrarily close **does not** make its residual second Taylor coefficient vanish mod \(p\) for its primitive local displacement. This applies to the stated canonical deformation; it does not claim arbitrary rational or modular companions come from it.


## 6. On the same native \(p\), the actual changing binary score is a Hensel coordinate

This is a positive supply on the canonically deformed stock, distinct from the lack of extra original equalities. Use actual cross-shore roots \(A,a;B,b\) with \(r=A-a,s=B-b,X=A+a,Y=B+b\) on the cleaned native \(p\mid c\) of §5. Also require the original cubic score to be residue-injective for distinct true roots. This can be ensured by the usual deletion of accidental score collisions on a bank of size \(P\) at average cost \(Ln^2/P\); exact score aliases of the fixed cubic occur only among bounded-size raw roots, since \(f(A)-f(a)=(A-a)(A^2+Aa+a^2+\kappa)\). The claim below directly needs only \(f(A)\ne f(a)\bmod p\) and the stated raw unit conditions at the actual vertex. Let
\[
 \ell(t)=f(a+U(t))+f(b+V(t)),\qquad
 \ell'(0)=YJ,\qquad
 J=rX f'(b)-sY f'(a).
\]
The companion upper score is exactly \(\ell(t)+c\), and its derivative is the same.

At fixed \(p\), the actual native vertices with \(J=0\bmod p\) cost only \(O(n^2)\) in the cleaned alphabet. Fix the actual two roots \(A,a\), so \(C=-[f(A)-f(a)]\ne0\bmod p\). Then the possible other two coordinates obey
\[
       f(B)-f(b)=C,\qquad
       (B^2-b^2)f'(a)=rX(3b^2+\kappa)\pmod p .
\]
The latter is a nonzero polynomial of degree two, since \(rX\) is a unit (even when \(f'(a)=0\bmod p\)). The former is absolutely irreducible for \(p>3\) and \(C\ne0\bmod p\). A reducible plane cubic over the algebraic closure would have a line. The line at infinity, a vertical line, and a horizontal line cannot divide this polynomial by the cubic terms; on a remaining line \(B=\lambda b+d\) the cubic and quadratic coefficients force \(\lambda^3=1,d=0\), leaving nonzero constant \(-C\). Thus Bézout gives at most six geometric pairs \((b,B)\), and each residue has bounded actual lift multiplicity on the cleaned raw alphabet. The argument may be used after the choice of either of the two canonical cross-shore matchings, since the union costs only a constant factor. Thus \(J=0\bmod p\) costs \(Ln^4\) original octets, with the same exact-partner and positive-weight interpretation as §5. This proof does not assume an asymptotically small derivative exceptional locus on a generic finite-field complex without checking the actual fibres.

Outside this original bad substock, \(\ell'(0)\in\mathbb Z_p^\times\). The rational denominator \(D\) of §5 is a unit on \(p\mathbb Z_p\). Because the coefficients are \(p\)-integral, on \(p^e\mathbb Z_p\) with any \(e\ge1\) ordinary successive lifting of the first derivative gives a bijection
\[
 \frac{\ell(p^e v)-\ell(0)}{p^e}\pmod {p^k}
                           \quad(v\bmod p^k), \qquad k\ge1 .
\]
For example subtract the outputs at \(v,v'\): the difference is \(v-v'\) times a \(p\)-unit, by the unit linear term and the higher terms divisible by \(p\). Injectivity implies bijectivity on each finite ring. At a native \(p\mid c\), taking \(e=v_p(c)\) preserves the full old \(p\)-mark while letting each column realize **any specified next \(k\) binary-score digits**. The upper block has precisely the same digit increment. Old marks at every other prime dividing \(c\) are preserved by taking the original canonical parameter with its factor \(c\) (and the fixed depression factor if needed). Independently for each column, any finitely many compatible prime-digit prescriptions with polynomial-size modulus product can be implemented by CRT in that parameter's numerator, then a sufficiently large shared prime denominator \(H\) ensures arbitrarily small fixed-polynomial real changes. Choose \(H\) first, so the one residue prescription for the numerator incorporates its modular inverse; a period multiple can make the parameter nonzero without adding more than a constant factor to the height.

These are controlled true scores on the **deformed** alphabet, with old gap/angle preserved. In a crossed rectangle a fixed column adds the same exact change to all incident edges, so the statement does not give four freely chosen independent edge increments, an old score replacement, or an unchanged normalized fourth-order numerator.
