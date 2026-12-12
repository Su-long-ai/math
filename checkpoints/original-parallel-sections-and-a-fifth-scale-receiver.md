# Parallel sections after four source roots, with the intercept chosen after a fifth root

**PROVED: fifth-scale conditional receiver for pure and nonpure cubics. The unrestricted eighth moment is OPEN.** This is not a new upper bound without a supply hypothesis. It upgrades the [single-prime owner test](original-four-source-adaptive-linear-row.md) on a bank of moduli, without requiring one shared target subset at the different primes, an injective reduction, or any bound on the raw residue classes.

Let \(S=f\) for a fixed cubic in \(\mathbb Z[X]\), \(A\subset[1,M]\cap\mathbb Z\), \(n=|A|\ge1\), \(r_j(z)=\#\{x\in A^j:\sum_i S(x_i)=z\}\), and \(T_j=\sum_z r_{j/2}(z)^2\) for even \(j\). Write \(T=T_8\) and \(L=M^{o(1)}\) for losses replaceable throughout by \(O_{f,\epsilon}(M^\epsilon)\), with dependence also on any fixed height/degree parameters below. The counted octets are actual ordered solutions
\[
                  \sum_i S(x_i)=\sum_i S(y_i)=z .
\]

## 1. What can be learned, and when

After seeing the four true source roots \(x\), select up to \(J\) tests. A test first selects a **single direction** in the plane \((S(y_1),S(y_2))\). After additionally seeing the actual fourth target \(w=y_4\), choose an arbitrary parallel line, independently for each \(w\). A target passes if it lies on one of the selected lines. The coordinates of \(y\) can be permuted by each test. Write \(N\) for the number passing, counting a union, not witnesses. Then over the rationals
\[
             \boxed{N\le L\big(Jn^5+\sqrt{Jn T_6 T}\big).}                       \tag{1}
\]
In particular \(T_6\le L n^4\). All single additional affine score rows after four source roots are included: subtract one coefficient times \(z\), choose the other two coordinates so at least one coefficient remains nonzero, and move the remaining term into the intercept. The row must not be constant on the target total by design. The intercept need not be linear or even a function of the fourth **score** alone.

There is a modular version. Sample a bank index \(b\) with any prescribed probability, with a modulus \(q_b>1\). Allow a new menu after seeing \(b\), and use lines modulo \(q_b\) with primitive normal, i.e. \(\gcd(a_1,a_2,q_b)=1\) for the two coefficients. Define
\[
 \Delta=\sup_{0<|d|\le 8H^2}\Pr_b(q_b\mid d),\qquad H=\max(1,\max_{u\in A}|S(u)|).
\]
Then
\[
 \boxed{\mathbb E_b N_b
      \le L\big(Jn^5+\sqrt{Jn T_6 T}\big)+O\big(J^{3/4}\Delta^{1/4}T\big).}     \tag{2}
\]
A test may be used at any multiple of \(q_b\) provided its effective normal is primitive modulo \(q_b\). In particular for distinct primes \(p\) one may test arbitrary nontrivial extra affine rows modulo \(p^h\), including \(h\) chosen after the source and prime. Subtract a baseline times \(z\), divide the common \(p\)-power from the remaining coefficients and the right side (or discard if inconsistent), and retain an active pair modulo \(p\); take \(q_b=p\). A row identically constant on the total modulo the original modulus is not allowed.

For a uniform bank of \(K\) distinct primes \(\asymp n\) and \(M\le n^C\), \(\Delta\ll_{f,C}1/K\). Even a fixed positive power of \(n\) such primes suffices. If \(J=n^{o(1)}\) and the averaged capture is \(\ge T/n^{o(1)}\), we obtain
\[
                                  T\le n^{5+o(1)}.
\]
Indeed \(T_6\le\sqrt{T_4T}\le L n\sqrt{T}\), so if \(\mathbb E N_b\ge\eta T\) with \(\eta\) greater than twice the coefficient of \(T\) in the last term of (2), then
\[
                          T\le L\big(Jn^5/\eta+J^2n^4/\eta^4\big).              \tag{3}
\]
The same holds for (1) without that last term. Thus if \(T\ge n^{5+\delta}\), \(M\le n^C\), the relative capture is at most
\[
                 n^{o(1)}(J n^{-\delta}+\sqrt J\,n^{-(1+\delta)/4})
                          + O_{f,C}((J^3/K)^{1/4}).                            \tag{4}
\]
In particular the obstruction is quantitative. The \(J^{3/4}\) cost in (2) uses a disjoint assignment to tests, not independence of the different lines.

The result also admits nonlinear readings, for instance a translated product \((y_1+a)(y_2+a)\) with source-adaptive center, or a line on \((y_1^2-y_2^2,2y_1y_2)\). See §5 for precise coefficient conditions, including which directions are allowed. A single primitive test modulo \(q>8H^2\) has \(\Delta=0\) without averaging.

## 2. The simultaneous direction ledger

Use one fixed ordering of the targets. Write them as \((u,v,c,w)\), with
\(\sigma=S(u)+S(v)+S(c)=z-S(w)\). We prove (1) for a general integer reading
\[
                  P(u,v)=(P_1(u,v),P_2(u,v))\in[-H,H]^2,\qquad H\le M^{O(1)}
\]
(enlarging \(M\) to at least 2 in height bounds). A **direction** is a rational one-dimensional vector subspace of \(\mathbb Q^2\); its lines are the affine translates. The reading is fixed throughout, not chosen separately for each source. Only finitely many directions of differences of distinct readings need be counted.

Here are the inputs for this more general statement.

* A fixed score has at most three roots. Any specified sum of two scores, or any **nonzero** difference of two scores, has at most \(L\) ordered representations. These hold by [binary divisibility](original-four-source-adaptive-linear-row.md#1-binary-multiplicities-and-a-one-prime-reduction), including the exceptional depressed sum because the original inputs are positive. Thus \(T_4\le Ln^2,\ r_3(\sigma)\le Ln\) and \(T_6\le Ln^4\).
* At one \(\sigma\), a fixed reading has at most \(L\) ordered triples. Some directions may be designated thin: **each** of their lines contains at most \(L\) triples at one \(\sigma\).
* For every other direction \(d\), at most \(Ln^2\) ordered pairs \(((u,v),(u',v'))\in (A^2)^2\) have \(P(u,v)-P(u',v')\in d\) nonzero. Only directions of actual differences need this hypothesis.

For the score reading, vertical and horizontal lines are thin by the binary sum bound. For any other direction the first score difference has at most \(n^2\) choices counted with multiplicity, and fixes a nonzero second score difference, with \(L\) representations. This proves all inputs.

For non-thin \(d\) define \(E_d(\sigma)\) to count ordered pairs of triples of the same actual total \(\sigma\) for which
\[
 P(u,v)-P(u',v')\in d\setminus\{0\},\qquad S(c)-S(c')\ne0 .
\]
Set \(R_d(\sigma)=\sqrt{E_d(\sigma)}\), and use the zero function for omitted directions. Then
\[
           \sup_d\|R_d\|_2^2\le Ln^2,\qquad \sum_d\|R_d\|_2^2\le T_6 .            \tag{5}
\]
For the first bound take a pair of pairs as above. It fixes the nonzero third score difference by total conservation, hence has at most \(L\) completions even before \(\sigma\) is specified. For the second, every counted pair of triples has exactly one rational direction.

On one line with \(s\) triples, all but \(O(L)\) partners of each triple have distinct reading and distinct third score. The same-third-score exception is bounded by the two-score sum bound. Thus if \(E_{\rm line}\) counts the resulting ordered good pairs on that line, \(s\le B+\sqrt{E_{\rm line}}\) for a single \(B\le L\) chosen also to cover thin lines. For \(j\) lines of direction \(d\) at \(\sigma\) their union therefore has size at most
\[
                           Bj+\sqrt j\,R_d(\sigma).                           \tag{6}
\]
Indeed, discard duplicate lines and use Cauchy on the disjoint lines. This also covers directions which occur for no distinct pair of readings.

## 3. Using the same direction across fourth roots

Put
\[
                         h_d(z)=\sum_{w\in A}R_d(z-S(w)).
\]
There is a common \(B_1\le Ln\) such that
\[
                  \sum_{z,d}(h_d(z)-B_1)_+^2\le 3n T_6.                       \tag{7}
\]
To see this, fix \(d\) and any finitely supported nonnegative weights \(a_z\). Then
\[
 \sum_z a_z h_d(z)\le\|R_d\|_2
 \bigg(\sum_\sigma\Big(\sum_{z,w:z-S(w)=\sigma}a_z\Big)^2\bigg)^{1/2}
 \le \|R_d\|_2\big(\sqrt{3n}\|a\|_2+\sqrt{L}\|a\|_1\big).
\]
The diagonal \(z=z'\) uses at most \(3n\) ordered completions, and \(z\ne z'\) uses a nonzero integer score difference, with at most \(L\) completions. By (5) choose \(B_1\ge \sqrt L\sup_d\|R_d\|_2\) with \(B_1\le Ln\), allowing the usual change in the subpower factor. Set \(a_z=(h_d(z)-B_1)_+\) and absorb the \(\ell^1\) term. Summing over \(d\) proves (7).

For each source of total \(z\), group the \(J\) chosen directions with multiplicities \(j_d\), \(\sum j_d\le J\). By (6) its number of accepted targets is bounded by
\[
 BnJ+\sum_{d:j_d>0}\sqrt{j_d}\, h_d(z)
 \le (Bn+B_1)J+\sqrt{J}\bigg(\sum_d(h_d(z)-B_1)_+^2\bigg)^{1/2}.
\]
This bound is uniform over all sources with that total. Multiplying by \(r_4(z)\), summing and applying Cauchy with (7) proves (1). Allowing permutations costs at most the constant \(24\). No direction has been paid for separately at every \(z\).

## 4. Lifting changing parallel sections without lifting an individual target

The next argument uses genuine target multiplicities, and works for the general reading of §2. For one source order, put \(m=r_4(z)>0,\ m_w=r_3(z-S(w))\). Make a subprobability \(\nu_z\) on nonzero differences of readings as follows:

1. Sample \(w\) with probability \(m_w/m\).
2. Sample two independent ordered triples of total \(z-S(w)\) from that fibre.
3. Record \(V=P(u,v)-P(u',v')\), discarding \(V=0\) without renormalizing.

For the whole original distribution, before any mask, set
\[
         D_z(q)=\sum_{V,V'} \nu_z(V)\nu_z(V')
              {\bf1}_{0\ne V\wedge V'\equiv0\pmod q}.
\]
Here \(V\wedge V'\) is the integer two-by-two determinant. It has absolute value at most \(8H^2\); thus \(\mathbb E_b D_z(q_b)\le\Delta\). Neither this distribution nor the original source depends on the bank index.

Now fix \(b\), the source, and the chosen menu. Assign each accepted target to **one** of its passing tests. For each test \(i\), let \(\nu_i\) be the part of the preceding subprobability on pairs both assigned to \(i\). Thus \(\sum_i\nu_i\le\nu_z\). Any two differences in the support of \(\nu_i\) have determinant divisible by \(q_b\), including pairs from different fourth roots: both differences are annihilated by the same primitive normal. Indeed both normal coefficients annihilate the determinant modulo \(q_b\), and their common gcd with the modulus is one.

Group the differences of \(\nu_i\) by their **rational** directions and choose a largest group \(d_i\), arbitrary if empty. Let \(e_i\) be the total remaining mass. If the group masses are \(s_j\), then
\[
   \sum_{j\ne k}s_js_k=(\sum s_j)^2-\sum s_j^2
      \ \ge\ (\sum s_j)(\sum s_j-\max s_j)\ \ge\ e_i^2 .
\]
The pairs on the left have nonzero integer determinant. Consequently
\[
                                \sum_i e_i^2\le D_z(q_b).                    \tag{8}
\]

At each \(w\), cover as many targets of test \(i\) as possible by a single **rational** line of direction \(d_i\). If \(s_{iw}\) of its assigned targets were present and \(l_{iw}\) are missed, at least \(s_{iw}l_{iw}\ge l_{iw}^2\) ordered pairs lie on different rational parallels. They have nonzero reading difference outside \(d_i\). In terms of the original normalizers,
\[
        e_i\ge\sum_{w:m_w>0}\frac{l_{iw}^2}{m m_w}
              \ge \left(m^{-1}\sum_w l_{iw}\right)^2.
\]
By (8) the total missed by this rational menu is at most
\[
                    m\sum_i\sqrt{e_i}\le m J^{3/4}D_z(q_b)^{1/4}.
\]
This allows the actual accepted targets, offsets and directions all to vary with the bank index. Apply (1) to the resulting rational menus for this index, average, and use Jensen. Summing \(m\) over sources gives \(T\), proving (2). With multiple coordinate orderings, first partition the tests by order and use this argument separately for each order. 

In this step, the only modular input needed of one test is that all differences formed **within** any one fourth-root fibre, pooled across all its fourth-root fibres, are pairwise parallel in the determinant sense modulo the given modulus. In particular effective moduli with large common factors cannot be counted as independent merely because the printed moduli differ.

## 5. More readings

Here are additional examples for the same fixed \(S\), with no change to the fifth-scale conclusion. All heights in the modular collision budget refer to the actual pair reading.

1. \(P=(G(u),H_0(v))\) for nonconstant fixed integer polynomials with at least one of degree \(\ge2\). Axes are thin by the binary sum estimate. Given the two raw entries for the other polynomial, a non-axial direction determines a nonzero difference of the degree-\(\ge2\) polynomial. A raw difference divides this value and leaves a nonconstant polynomial equation. This gives at most \(L\) choices. This includes mixed raw and score readings.
2. \(P=(uv,u+v)\): for any rational \(a\), the directional level is
   \(uv+a(u+v)=t\). With \(a=b/c\) in lowest terms it becomes \((cu+b)(cv+b)=c^2t+b^2\). Only directions of actual differences matter, so \(|b|,|c|\le M^{O(1)}\). Nonzero products have at most \(L\) representations, the zero product at most \(2n\), giving the required \(Ln^2\) pair energy. A fixed joint reading gives at most two ordered pairs and hence at most six triples at one \(\sigma\). **Exception:** \(u+v=t\) alone need not be thin or have the required energy. In the exact theorem omit this direction. For the modular theorem require the coefficient of \(uv\) to be a unit modulo \(q_b\), for example the displayed translated product. If a nonzero vector \(V\) in test \(i\) has the exceptional rational direction, then \(V_2=0,\ V_1\ne0\), and \(q_b\mid V_1\). Discard such mass from all \(\nu_i\) before selecting their largest group, choosing a nonexceptional direction even for an empty remainder. The total discarded mass \(e_0\) has mean \(\le\Delta\). It contributes at most \(m\sqrt{J e_0}\) extra missed targets by the same Cauchy argument, absorbed by the last term of (2).
3. \(P=(u^2-v^2,2uv)\). A fixed reading has at most two complex-square preimages with real coordinates, hence at most six triples at one \(\sigma\). Each directional level is
   \[
                          a(u^2-v^2)+2buv=t
   \]
   with coprime integers \(a,b\) of polynomial height chosen from an actual difference. The zero level lies on at most two lines, with \(O(n)\) points. For nonzero \(t\), \(a=0\) gives an ordinary product. Otherwise
   \[
                           (au+bv)^2-(a^2+b^2)v^2=at .
   \]
   For square \(a^2+b^2\) use the divisor bound. Otherwise the two conjugates give an algebraic integer of nonzero norm \(at\) in a real quadratic field, with both embedding sizes polynomially bounded. Its principal ideal divides \((at)\), which has at most \(\tau(|at|)^2\) ideal divisors by prime ideal factorization in degree two. Generators of each such ideal differ by units, with absolute values in either embedding between reciprocal polynomial and polynomial size. A real quadratic unit of absolute value greater than one has absolute value at least \((1+\sqrt5)/2\), by its integral trace and norm \(\pm1\). Thus there are \(O(\log(3M))\) possibilities up to sign, uniformly in the field. The embedding into the norm equation is injective. This proves the same \(Ln^2\) pair energy uniformly in the direction. No nondegeneracy assumption on the target score shells is used.

More generally, a fixed finite menu of such readings is harmless by summing their estimates. Allowing a **new reading map** for every source is not justified by (5), and allowing a different direction at every fourth root is not justified by (7).

## 6. Boundary and next test

For \(S(u)=u^3,\ A=[n]\), the four-sum range gives \(T\ge n^5/4\). This is a genuine fifth-scale family, and (4) gives no contradiction there. Even if every individual target can choose its own line, the source-first menu property need not follow. Conversely a common dilation divisible by \(p\) can put all targets on the same line modulo that \(p\); a single such shallow modulus has \(\Delta=1\). The [finite regression](../experiments/original_parallel_sections.py) checks real and modular witnesses and the exact original multiplicities; it is not an asymptotic proof.

The [two secant readings](original-two-true-secant-readings-fifth-scale-decoder.md) are nonlinear functions involving the source. Nor does a native marked ledger of size \(T/p\) per prime give \(T/n^{o(1)}\) on average over primes of polynomial size. This distinction is essential. What remains to test is whether the *full*, unmarked excess forces parallel sections on some fixed pair reading, or whether the true four-sum fibres can remain simultaneously dispersed over all of these pencils while still carrying the excess. The present proof constrains such an excess, but does not supply any pencil.
