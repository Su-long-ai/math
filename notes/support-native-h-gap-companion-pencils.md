# Genuine companion prime packets for the literal old H gap word

**Unrestricted scalar eighth moment OPEN.** This uses the [crossed literal \(Hks\) word](https://github.com/Su-long-ai/math/blob/cec6df5bd4271d2e2a0f34f825e049a89cbbc03b/notes/support-native-h-gap-crossed-jacobi.md). The four early roots are the two whole upper chords, **not** a complete first old row. There is no auxiliary root or late virtual prime. The resulting positive primitive signal is at its own natural local scale and does not contradict the corresponding upper.

## 1. One real pencil on the same two unseen displacements

Freeze the actual upper gaps \(j,r\) and score difference \(C=G-g\ne0\). The unknown actual lower gaps are \(k,s\), with \(ks(k-s)\ne0\). Use the primitive pair \((k_0,s_0)=(k,s)/\gcd(k,s)\) with a positive gcd. It is genuine ordinary arithmetic; the gcd divides \(C\). Define binary quadratics in the primitive pair and their actual values by
\[
 P=(j-r)k_0s_0,\qquad Q=(jk_0-rs_0)(k_0-s_0),\qquad A=PQ .
\]
On \(jr(j-r)\ne0\) these are coprime split quadratics, each squarefree. Their resultant and the upper unit gates have polynomial height in \(M\). The global class of \(A\) is the literal \([Hks/C]_2\); their quotient is a rational square by the old formula for \(H\). Also
\[
     \frac P Q=\frac{s/k}{(1-s/k)^2}\frac C H .
\]
For each positive integer \(i\) put
\[
 S_i=P-i(i+1)Q,\qquad B_i=(P-i^2Q)(P-(i+1)^2Q).
\]
Then
\[
                         A+B_i=S_i^2                                  \tag{1}
\]
as an exact polynomial identity on the original missing lower ratios. These are companions in one fixed early binary pencil, not repeated arbitrary calibrations of an unrelated integer.

For odd indices \(1\le i\le K\) the two squared labels \(i^2,(i+1)^2\) are disjoint between indices. At most a bounded number can fail to give two squarefree factors over \(\mathbb Q\), since the discriminant of the quadratic pencil \(P-\lambda Q\) is a nonzero polynomial of degree at most two. Different \(\lambda\)'s give coprime factors. The same is true at a prime outside the corresponding nonzero resultant/discriminant factors, using fixed early information. In fact the prime divisors shared across different factors in this pencil divide \(\operatorname{Res}(P,Q)\) or \(\lambda-\mu\): a common projective root of \(P-\lambda Q\) and \(P-\mu Q\) at distinct residues would be a common root of \(P,Q\).

**The class receiver for \(B_i\) is equally early.** A pair of coprime squarefree binary quadratics \(F_1,F_2\) gives \(L\) rational directions of polynomial height per class of \(F_1F_2\). One can see the needed rational-2-torsion argument without computing any general Jacobian: in an affine chart \(w^2=dF_1(z)F_2(z)\), put \(u=w/F_2(z)\). The relation \(F_1(z)-u^2F_2(z)/d=0\) makes the quadratic discriminant in \(z\) a square of the form
\[
                           v^2=a u^4+b u^2+c.
\]
The leading and constant terms are nonzero since both binary forms are squarefree. The intervening degree-two discriminant polynomial in \(u^2\) has different roots: it is the pair of different branch values of the degree-two rational map \(F_1/F_2\). Equivalently apply Riemann–Hurwitz and the degree-two fiber count. Thus
\[
                  (X,Y)=(a u^2,a u v),\qquad
                  Y^2=X^3+bX^2+acX
\]
is a nonsingular elliptic curve with rational nonzero 2-torsion. All coefficients and images have polynomial height, so [Dujella Theorem 1.1 and Corollary 1.3](https://arxiv.org/pdf/2312.03655) over \(\mathbb Q\) bound the points by \(L\). Recover \(u\) with bounded ambiguity then \(z\) from its actual binary quadratic equation. Work with homogeneous discriminants if one affine coefficient vanishes; zero forms, the point at infinity, and the bounded exceptional directions cost only bounded menus. This is also a direct proof when neither quadratic has a rational root. Applied to \(B_i\) and to \(A\) (or the split-quartic map), the [four-head ratio receiver](https://github.com/Su-long-ai/math/blob/e2e806d8b079ae709a8ad5601e78bd1a6ea23256/notes/support-native-raw-parallel-energy-area-receiver.md#3-four-true-heads-and-a-short-ratio-menu-cost-the-fourth-power) costs \(L(J+1)n^4\) for any \(J\)-menu of actual classes from the four early roots. All heights are polynomial uniformly for \(i\le n^{O(1)}\).

## 2. Polynomially many private true prime packets on a hypothetical excess

Suppose the physical proper scalar stock has \(T\ge n^{5+\delta}\), \(M\le n^{O(1)}\), and \(0<\eta<\delta\). Exclude any polynomial-height early support, possibly chosen differently after the four actual upper roots, together with \(Cjr(j-r)\), \(\operatorname{Res}(P,Q)\) and the relevant fixed-index bad discriminants. The support for a fixed index is polynomial-height and known from the early roots. A global class with product of its odd-valuation primes outside that support \(\le Z\) is an early menu of at most \(2Z\,2^{\omega(\text{early support})}=LZ\) classes (the sign and the supported primes cost only \(L\)). Thus \(Ln^4 Z\) genuine octets for each \(A\) or each good \(B_i\), and the bounded projective zero directions also cost \(Ln^4\) per index.

Take \(K=\lfloor n^\beta\rfloor\), with a fixed sufficiently small \(0<\beta\ll\eta\), and \(Z=n^{1+\delta-\eta/3}\). A union over the \(K\) actual indices shows that on all but \(o(T)\) real weight, **every good** \(B_i\) and \(A\) has odd-valuation product \(>Z\) outside its early support. No branch prime or global class has been guessed in this step.

On each actual pair, for every \(p\) outside the common early resultant \(P,Q\) are not both zero; as a polynomial in \(i\) the condition \(p\mid B_i\) has at most four residues if \(Q\) is a unit, and none if \(Q=0\). So the total small-prime log contribution, summed over all indices on this same pair, obeys
\[
                   \sum_{p\le2K+2}\#\{i:p\mid B_i\}\log p
                       \ll K\log K .
\]
Here early bad primes are excluded, and counting all nonzero valuations only overestimates the odd support. This uses \(\sum_{p\le x}\log p\ll x\) and \(\sum_{p\le x}(\log p)/p\ll\log x\). For \(\beta\) sufficiently small, a fixed positive proportion (even \(90\%\), adjusting constants) of the good indices each retain odd product \(> n^{1+\delta-\eta}\) from **actual primes \(p>2K+2\) alone**. Distinct odd indices have disjoint such packets, since each \(\lambda-\mu\) is a product of integers of size \(\le2K+2\). At every retained prime of \(B_i\), the same actual \(A\) is a nonzero square by (1); conversely at every good divisor of \(A\) all the \(B_i\) are nonzero squares. At a prime of \(B_i\), all other companions have the exact squareclass of the known constant \((\lambda_i-\mu_{j,1})(\lambda_i-\mu_{j,2})\), where \(\lambda_i\) is the actual one of its two roots. The latter is a two-way label, not given for free. The endpoint roots and all masks are unchanged.

Thus on hypothetical excess the same real octets carry polynomially many private genuinely superlinear odd packets at genuinely polynomial-size primes. This is not achieved by making the prime set of \(A\) itself be large-prime only, and it does not price any of the late \(B_i\) prime names.

## 3. A literal primitive contact, with its correct local upper

Average the preceding first over indices \(i\), then over their two roots \(\lambda=i^2,(i+1)^2\), then over the \(O(\log M)\) dyadic windows of eligible primes, to fix one actual global choice \((i,\lambda,\mathcal P)\) carrying \(\gg T/L\) original real marked pairs. Each such pair has at least one physical \(p\in\mathcal P\) on its nonzero exact companion factor \(P-\lambda Q\). The polynomial heights and \(p>2K+2\) put this dyadic bank at polynomial size in \(n\). Put \(B=s/k\) on the same crossed lower ratio and retain the original unit chart. At these **same marked primes**,
\[
         \Delta_\lambda:=H/C-\frac{B}{\lambda(1-B)^2}=0\bmod p,
                     \qquad \chi_p(Hks/C)=+1,                 \tag{2}
\]
for the literal quadratic character. The additive correction is a completely unilateral function of the actual lower crossed row. The multiplicative word is the original gap word times the known outer multiplier \(1/C\). Nothing from a typical prime is substituted into the positive contacts.

There is a real primitive signed lower on the physical stock with the coupled **exact** \(\Delta_\lambda=0\) sector removed. That sector costs \(Ln^4\) as an exact rational-menu count (for each four true uppers this is one quadratic in the hidden direction); removing it does not remove any of the furnished nonzero factor receipts. Define the full primitive signal using actual unit masks as
\[
       \sum_{p\in\mathcal P}\sum_{\rm physical}
             \chi_p(Hks/C)\left({\bf1}_{p\mid\Delta_\lambda}-\frac1p\right).
                                                                    \tag{3}
\]
The full contact term is nonnegative at all eligible contacts by \(\lambda\in\mathbb Q^{\times2}\), and has the preceding positive lower. In the reciprocal subtraction the phase is the same global squareclass \(A\), and dropping unit masks from this reciprocal term changes only \(O(1)\) primes per physical nonzero evaluation, hence \(O(n^{-\beta})\) per row. The squared divisors omitted by taking an actual squarefree class have the same bound. Apply the [real-character moment argument audited in the genuine two primitive banks](https://github.com/Su-long-ai/math/blob/132c7df77b2d730fdd9f12e62fe5fe37dd735a83/notes/support-doubled-kummer-two-primitive-banks.md#2-few-biased-squareclasses-with-a-true-physical-receiver) to this *fixed dyadic* bank: outside a polynomially small exceptional list of squareclasses its reciprocal sum is power-small. The exceptional list costs \(Ln^4\) per label by §1 and can be made smaller than \(T/L\) by choosing the moment cutoff exponent sufficiently small in terms of \(\delta\). Zero \(A\) has character zero. Thus (3) is indeed \(\gg T/L\). The bracket is exactly the average of the true primitive additive modes \(p^{-1}\sum_{\xi\in\mathbb F_p^\times}e_p(\xi\Delta_\lambda)\).

This is not a signed excess over the proper comparison. On the complete field crossed variables \(X=r/j,\ B=s/k\), the contact \(\Delta_\lambda=0\) says
\[
        \frac1{1-X}
            = \frac{B(1-\lambda+\lambda B)}{\lambda(1-B)^2}.
\]
One \(X\) at most for each \(B\), at most two \(B\)'s for each \(X\). Hence the positive contact adjacency has counting-measure \(\ell^2\) norm \(O(1)\); the noncontact subtraction is \(p^{-1}\) times the same Jacobi operator of norm at most \(\sqrt p\). On uniform complete open crossed variables, however, the contact term is \((1+O(p^{-1}))/p\): all but boundedly many \(B\)'s have their admissible solution \(X\), and the companion character there is exactly \(+1\). The Jacobi subtraction is only \(O(p^{-3/2})\) in that complete normalized average. The comparison is therefore a real local principal-size incidence, despite the two primitive character labels.

With the exact physical ratio collision bound of the Jacobi note, the unnormalized averaged-bank upper in a dyad \(p\asymp P_*\) is \(L(n^4P_*+T)\) on the same exact crossed \(C\)-stock. Removing the exact-zero sector from this upper costs at most \(Ln^4\#\mathcal P\) and is absorbed in the first term. The upper has no power separation from the lower, even before attempting the old \(p\mid t\) color. The supplied \(p\)'s in (2) are the **actual** B-factor divisors, not automatically old \(t\)-divisors or a typical common fixed \(p\). The demonstrated no-closure is a comparison with the correctly normalized primitive kernel, not the earlier additive zero-mode-only comparator.

[Regression](../experiments/check_support_h_gap_companion_pencil.js) checks the exact square sums, old-word normalizations, genuine prime-contact signs on real inputs, and the bounded field contact degrees.
