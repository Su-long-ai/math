# Ordinary-prime pole attachment and a full two-infinity conic decoder

**Status: proved exact rational label receiver on the original two-ordinary-mark source; it does not supply either exact label.** At the critical height, allowing the second quartet's actual large *own ordinary* prime to be unknown still costs only \(M^{o(1)}n\) records for each complete first quartet if its exact additive label is given and its exact Mellin label has a bounded-degree rational profile in its actual upper cubic score. If the target ordinary prime is on a horizontal gap alias, the Mellin profile alone suffices for this bound. No cubic-native signed identity at that ordinary prime is presumed.

Use the [same genuine marked rows](https://github.com/Su-long-ai/math/blob/fbecf8164130ebea01ffd37331a7fb9a8231a23d/notes/original-both-ordinary-marks-and-shared-cubic-axis.md) at the fixed depressed cubic \(f(x)=x^3+\kappa x\) and strict one-sign tail. Write \(E=(a,b),F=(c,d)\), their gaps \(j,k,r,s\), their true common nonzero score difference \(t=D(a)-D(b)=D(c)-D(d)\), and ordinary defects \(m=j-k\ne0,\ m'=r-s\ne0\). The first record is completely known. The actual target ordinary mark \(P_*\asymp P\) is not supplied; it divides \(m'\), does not divide \(t\), and has actual signed raw/score injection for the four original target roots in the whole ambient palette. Assume \(P^2\gg M\), so an ordinary \(P_*\) divisor of any nonzero raw gap difference has valuation one. This holds at \(M\asymp n^2\) for the stated superlinear \(P\).

Use the exact ground-field checkerboard, not its cubic-native simplification:
\[
 \begin{split}
 H&=\zeta(a,c)+\zeta(d,b)-\zeta(a,b)-\zeta(d,c),
  & \zeta(A,B)&=\frac{\operatorname{gap}(B)(D(A)-D(B))}
                     {\operatorname{gap}(A)-\operatorname{gap}(B)},\\
 \nu&=\frac{\varphi(a,c)\varphi(b,d)}{\varphi(a,b)\varphi(c,d)} .
 \end{split}
\]
All the exact rational label denominators are required live; in particular zero exact horizontal gap difference is not a label. Forecast one exact additive \(H_0(E)\) of polynomial height and one nonzero rational Mellin profile \(V_E(h)\) of bounded degree, with polynomial-height coefficients preassigned after the complete first row. The variable \(h=D(c)\) is the actual upper cubic score **over the integers**, not a free new modular label. Where the exact forecast is undefined we make no claim.

The additional native input on the first row at \(P_*\) is just that both gaps and midpoint sums \(j,k,x_a+y_a,x_b+y_b\) are units. Failure has an original \(Ln^5\) cost (\(L=M^{o(1)}\)): choose the two first-row roots of the affected nonzero exact gap or sum, and any three roots of \(F\) containing a whole chord; the known nonzero difference or sum attaches \(P_*\) at divisor cost. The ordinary mark reads the missing **actual** \(F\) root from its raw linear congruence in its own injective bank, then the exact \(t\) determines the remaining exact nonzero binary score of \(E\). On the strict one-sign tail the exact midpoint sums cannot vanish. This pruning does not assert that all roots of \(E\) are ambient raw-injective at the other row's unknown prime.

## 1. True ordinary equal-gap conic and its two ends

At \(P_*\), the two target gaps are the same nonzero \(r\). If \((U,V)\) are the sums of the two respective raw endpoints, the exact native condition is
\[
              (U-V)(U+V)=C,\qquad C=4t/(3r)\ne0 .
\]
Parametrize by \(w=U-V\):
\[
             U=(w+C/w)/2,\qquad V=(C/w-w)/2 .
\]
This is a rational conic over the reduction field; the very same proof works in characteristic zero on an **artificial fixed equal-gap** conic with this exact \(r\) and exact \(t\).

At equal gaps write the two target chords as \((x,y),(x+\delta,y+\delta)\). With \(B\) the literal B09 denominator and \(\Delta\) its first numerator factor,
\[
        B(c,d)=t,\qquad \Delta(c,d)=-t,\qquad
        \varphi(c,d)=f(c_{\rm head})-f(d_{\rm head}).
\]
In particular the target's vertical B09 label has no pole at its own ordinary mark, even though its vertical B04 label genuinely does.

For a fixed source chord \(A\) of gap \(j_A\) and sum \(X_A\), the horizontal \(B_{A,c}\) as a polynomial in the target sum \(U\), with the fixed target gap \(r\), has leading coefficients
\[
     -(2j_A+r)U^2/4+(r-j_A)X_A U/2.
\]
The next coefficient is not needed: if \(r=-2j_A\) the linear coefficient is a unit. Thus this is nonzero of degree \(d_A\in\{1,2\}\), while the literal horizontal numerator has degree five with leading coefficient \(3j_A/32\). The same holds for \(b,d\). Now let
\[
                    W(E,F)=\frac{\varphi(a,c)\varphi(b,d)}{\varphi(c,d)}.
\]
At \(w=\infty\), \(U,V\) grow with opposite signs, so the true vertical \(f(c_{\rm head})-f(d_{\rm head})\) has pole order 3. At \(w=0\), they grow in parallel and their head difference is exactly \(w/2\), so the same vertical factor has pole order 1, with nonzero leading coefficient \(3C^2/32\). The two horizontal orders \(5-d_a,5-d_b\) are unchanged at both ends. It follows that the pole orders of \(W\) differ by exactly two, namely \(7-d_a-d_b\) and \(9-d_a-d_b\).

The upper cubic score \(h=D(c)\) has pole order two at **both** ends. Every nonzero rational function of \(h\) therefore has equal orders there. This proves that \(W\) cannot identically equal any prescribed \(V_E(h)\varphi(a,b)\), and in particular handles the possible cancellation of a horizontal leading denominator without assuming a generic gap slope. If the cleared forecast reduces identically to zero or infinity, only a nonzero horizontal numerator or denominator polynomial remains, again with bounded roots on this conic. More precisely clear the two forecast coefficient polynomials with a common primitive integer content; at least one stays nonzero at a good prime. Then the cleared conic equation is nonzero by the orders above or by the one surviving factor. Shared numerator/denominator zeros of the forecast do not create an entire component. Hence **given \(P_*\) and one native gap \(r\)** complete candidate target residue rows on the supplied Mellin profile have bounded cardinality. The actual \(P_*\)-clean target vertices lift them at most once.

## 2. Non-alias case: the exact additive pole reads the unknown mark

First suppose \(P_*\) misses both horizontal gap differences \(j-r,k-s\). Then the horizontals of \(H\) are integral at this prime. Its original vertical terms are \(-kt/m\) and \(-rt/m'\). Writing \(a'=m'/P_*\), a unit small cofactor, the actual first pole identity is
\[
        P_* H_0\equiv
        -\,r t/a'
        - {\boldsymbol1}_{P_*\mid m}\, k t/(m/P_*)\pmod {P_*}.
\]
When \(P_*\nmid m\) this residue is nonzero, so \(P_*\) belongs to the divisor menu of the **known exact reduced denominator of \(H_0\)**. Otherwise it belongs to the divisor menu of the known nonzero integer \(m\). In either case there are only \(L\) possible marks after the first record and forecast are known. Enumerate \(|a'|\ll M/P\); at each fixed mark and cofactor the displayed residue determines \(r\), since \(t\) is a unit. Apply the conic result, at cost \(O(LM/P)\). There is no assumption that the two true ordinary marks coincide.

## 3. Horizontal alias: no need even for the additive forecast or a bank enumeration

If \(P_*\mid j-r\) or \(P_*\mid k-s\), the common native target gap is one of the two known exact integers \(r_0=j,k\) reduced at \(P_*\). Set up the **exact auxiliary** constant-gap conic from §1 over \(\mathbb Q\), with gap \(r_0\ne0\) and the same **true exact** \(t\). An actual target of the alias branch need not lie on this conic over \(\mathbb Q\); it lies on its reduction at its own unknown \(P_*\).

Insert into that auxiliary conic the exact prescribed rational \(V_E(h)\), clear denominators of
\[
 \varphi(a,c)\varphi(b,d)=V_E(h)\varphi(a,b)\varphi(c,d),
\]
and express the result in \(w\). By the two pole orders in §1 over characteristic zero it is a single **nonzero** Laurent polynomial; clear its fixed denominators and strip powers of \(w\) (the latter is a unit on the actual native conic). All resulting coefficients have polynomial height, and degree is bounded in terms of the forecast degree alone. No unpredictable modular component is used.

For each of the four raw target coordinates the conic parametrization gives the literal expression \(a_i w+b_i/w+c_i\) with known rational coefficients. The resultant of the nonzero conic phase polynomial and \(w X-(a_iw^2+c_iw+b_i)\) is a nonzero bounded-degree polynomial in \(X\): each root of the conic phase polynomial is nonzero and only prescribes at most one \(X\); a nonzero constant phase polynomial is also harmless. Clear only its fixed integer denominators. At every relevant \(P_*\) the actual target coordinate's evaluation of this polynomial is divisible by that prime. This follows from the common-root property of the same Sylvester determinant, not a claim that the target raw roots themselves have been lifted into the auxiliary rational conic. Fixed-small primes and prime divisors of denominators in the fixed coefficients are either unavailable at this scale or an \(L\)-menu from \(E\).

If any one of the four such actual endpoint evaluations is nonzero as an integer, choose that one **actual endpoint** (there are \(n\) possible values) and attach \(P_*\) by its divisors; at each known mark and fixed native gap the phase conic has bounded physical fibre. If all four evaluations are exactly zero, only boundedly many true quartets are possible, each with divisor-many prime marks since \(m'\ne0\). This pays all horizontal alias occurrences with \(Ln\), even allowing arbitrary \(H\). It is essential that only *one* actual root is used to attach a prime, not an arbitrary uncounted list of algebraic \(\mathbb F_p\) targets.

Combining the two branches proves \(L(n+M/P)\) original positive receivers per complete \(E\), hence \(Ln^5\) when \(M/P\ll n\) in the critical regime. The assigned own ordinary primes, the shared smaller cubic prime, and the actual transverse cubic prime do **not** by themselves give the needed exact \(H_0,V_E\) predictions. In particular one must not interpret the arithmetic denominator pole or the exact auxiliary conic as a Fourier lower already present on the scalar source.

## 4. Checks on actual old marks and a genuine horizontal alias

[Exact replay](../experiments/support_ordinary_gap_conic_receiver.js) uses the original own primes 257 and 653 on the same actual \(t=85188509\) record pair, tests the computed rational denominator and local pole residue, and checks the same-gap conic against the actual literal phases. A separate all-private physical alias has
\[
 E=((114,68),(135,130)),\quad F=((1,2),(54,102)),\quad
 t=903737,\quad p_E=41,\quad P_*=47 .
\]
Here \(m=41,\ m'=47\), \(r=-1\equiv j=46\pmod {47}\) but \(r\ne j\) over the integers. The exact degree-20 conic phase polynomial and its four actual endpoint projection resultants are formed in BigInt. All four projection evaluations are nonzero exact integers and divisible by the true 47, verifying this read order without assuming the mark in advance.
