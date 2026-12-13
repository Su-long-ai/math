# Native CRT vertical colours and saturation near six

**Exact signed supply, not an upper.** This is a product-modulus extension of
[the one native colour lemma](../checkpoints/original-native-one-common-color.md).
The key is to pay properness by the **sum of the squared sizes of the
actual colours**, not the number of colours times \(n^2\). In the
near-sixth low-fold class this gives an almost full bank of saturated
colours with a common integer lift, at modulus close to \(n^2\).

Use the notation, comparable shell, polynomial height and divisor losses
\(L=n^{o(1)}\) of that checkpoint. Thus \(A\) has \(n\) physical roots,
\(z_x=f(x)\) for a fixed integral cubic,
\(T=T_8(A)\ge n^{5+\delta}\), and its winning real shift satisfies
\(H_A(d)\ge T/L\). For almost every native prime \(p\asymp n\) retain the
same fixed score-injective \(B=B_p\) of §2, independent of \(d\).
Let \(q\asymp Q\) be an auxiliary prime distinct from \(p\), with \(Q\)
at a fixed positive power of \(n\), and put \(D=pq\). Throughout
“typical pairs” means that \(1-o(1)\) of the pairs work; in
particular for almost every native \(p\), almost every auxiliary
\(q\) works. In the exact \(q=0\) colour test below it is also
convenient to choose the auxiliary prime first, and then the native one.

For a CRT colour \(s\bmod D\), let \(\mathcal D_s\) be the set of actual
ordered chords \((x,y)\in B^2\) with \(z_x-z_y\equiv s\bmod D\); put
\(m_s=|\mathcal D_s|\). Let \(S_s(d)\) sum the same signed octets
as in the native checkpoint: all four chords are of colour \(s\),
their two actual gap differences coincide at the same nonzero integer
\(v\), all eight roots are distinct, and the real part is taken with
phase \(e(-dv)\). Knowledge of \(s\) and the four positive source
roots determines the four targets from the one old alphabet \(B\);
indeed its reduction modulo \(p\) already does so. The auxiliary
colour is genuine extra compatibility, not an additional lift choice.

## 1. Exact lower and size-weighted properness

For any nonnegative \(w:\mathbb Z/D\to\mathbb R\) with \(w(0)=1\),
nonnegative Fourier transform, and \(W=\sum_s w(s)\), the same
nonnegative square as in §3 of the native checkpoint gives
\[
 \sum_{s\ne0} w(s)S_s(d)
 \ \ge\ \frac{W H_A(d)}{L D^3}
          -\frac{Ln^4}{D}-L\sum_{s\ne0}w(s)m_s^2.                \tag{1}
\]
For clarity, use the true score wave
\(b_s(t)=D^{-1}\sum_{j\bmod D}|F_B(t+j/D)|^2e_D(-js)\) and let
\(J_d(t)=D^{-1}\sum_j |F_B(t+j/D)|^2|F_B(t+d+j/D)|^2\).
The weighted unsquared product of the two \(b_s\)'s is pointwise
real and at least \(W J_d/D\). Since \(B\) is injective even modulo
\(p\), the only score-\(D\)-zero chords are the diagonal,
with constant wave \(|B|\). Remove it and apply weighted Cauchy:
the lower is \(WJ_d^2/D^2-2n^2 J_d/D\).
Here \(\int J_d\le Ln^2\) by the fourth moment and
\(\int J_d^2\ge H_B(d)/D\) by the nonnegative diagonal.
The true integer orthogonality, and the comparison
\(H_B(d)\ge H_A(d)/L\) from the native checkpoint, give the
first two terms of (1).

For every nonzero colour the chords form a partial matching in each
orientation, so a root is on at most two chords. An individual nonzero
integer score gap has multiplicity \(L\); thus at fixed \(v\) at
most \(Lm_s\) ordered chord pairs have gap difference \(v\).
Those involving a specified root number \(O(L)\). The zero lag
costs \(Lm_s^2\). Within a book at most \(O(m_s)\) pairs share a
root, costing \(Lm_s^2\) after pairing at the fixed lag. For
cross-book repetition, choose the first pair in at most \(m_s^2\)
ways and require a specified first-book root in the second pair
at its fixed lag, costing \(O(L)\) possibilities. These are absolute
losses and prove the last term of (1) without changing the physical
phase.

## 2. Unrestricted CRT colours and the near-sixth full bank

For typical pairs with \(w=1\),
\[
 \sum_s m_s^2\le L(n^2+n^4/D),\qquad
 \boxed{\displaystyle\sum_{s\ne0}S_s(d)\ge
       \frac{H_A(d)}{L D^2}-L(n^2+n^4/D).}                       \tag{2}
\]
In the first count extend the actual chords back to \(A\).
The exact equality of their two score gaps contributes \(T_4(A)\le Ln^2\).
For a nonzero difference of two gaps, first impose \(p\)-divisibility:
averaging over \(p\asymp n\) and the polynomial-height divisor bound
leaves at most \(Ln^4/p\) such ordered pairs at a typical \(p\).
Conditional on it, the same divisor average over \(q\) retains
at most \(Ln^4/(pQ)\). The estimate (1) with \(W=D\) now gives (2).
The proof works for the product of any fixed number of independent
auxiliary primes at polynomial scales, with the same conditional
averaging. For instance \(Q\le n^{\delta-\epsilon}\),
\(0<\epsilon<\delta\), makes the main term in (2) dominate.
In the near-sixth case one may take \(Q=n^{1-\epsilon}\).

Suppose moreover that \(T=n^{6-o(1)}\) and \(S=f(A)\) has
\(|kS|\le n^{2+o(1)}\) for each fixed \(k\). Put \(m=n^2/D\);
assume \(n^\epsilon\ll m\le n\). Simultaneously for any fixed
finite collection of orders, the same divisor argument on the
**distinct integers** \(kS-kS\) gives
\[
              |(kS-kS)\cap D\mathbb Z|\le Lm .
\]
The zero value costs one. The cap \(m_s\le Lm\) is uniform in
the colour, since subtracting one actual gap in that colour
puts every other distinct gap in \((2S-2S)\cap D\mathbb Z\);
apply the binary divisor bound for true chord multiplicity.
Write
\(U_s=\{(z_x-z_y-\widetilde s)/D:(x,y)\in\mathcal D_s\}\).
Anchoring by one actual element similarly gives at most
\(Lm\) values in any fixed fold \(kU_s-\ell U_s\).

Each \(S_s(d)\) is absolutely at most \(Lm_s^3\) by the fixed-lag
count. The lower in (2) is \(Dm^3/L\). Comparing with the
uniform upper therefore yields at least \(D/L\) colours with
\(m_s\ge m/L\) and \(S_s(d)\ge m^3/L\), with changing subpower
losses. These are true quotient fibres with a common integer lag,
not separate old and fresh colour inventories. The near-sixth
assumptions do not identify an interaction sheet in those fibres.

## 3. An exactly zero fresh score colour

Take instead \(w(s)=1_{q\mid s}\). This is positive definite
with \(W=p\), and keeps precisely the nonzero old colours with
**zero auxiliary score colour**, with no substitution of a small
nonzero colour. For typical pairs,
\[
 \boxed{\displaystyle\sum_{\substack{s\ne0\bmod pq\\q\mid s}}S_s(d)
  \ge \frac{H_A(d)}{L p^2q^3}
      -L\left(\frac{n^4}{pq}+\frac{n^2}{q}
                     +\frac{n^4}{p q^2}\right).}                 \tag{3}
\]
Indeed average first over \(q\) on the nonzero literal gaps
of \(A\): at a typical \(q\) there are at most \(Ln^2/q\)
true chords divisible by \(q\). To estimate the weighted
properness price in (1), pair two of these chords. Exact gap
equality costs at most \(Ln^2/q\); otherwise the typical native
divisor average on their gap difference contributes at most
\(Ln^4/(p q^2)\). Intersect this typical-pair statement with
the fixed-alphabet condition of the native checkpoint. This
also proves the asserted native-first form by Fubini; it is
not a claim about every specified \(q\) and \(p\).

In particular \(q\le n^{\delta/2-\epsilon}\) pays (3), for
\(0<\epsilon<\delta/2\), or \(q\le n^{1/2-\epsilon}\) in the
near-sixth case. For a pure cubic
\(f(x)=a(x+b)^3+c\) with \(a,b,c\) fixed rational and at a
good prime \(q\equiv2\pmod3\), the score map is bijective over
\(\mathbb F_q\), so the zero auxiliary colour forces all four
actual raw differences to be divisible by \(q\). This statement
does not follow for an arbitrary cubic or for a nonzero auxiliary
colour.


## 4. At the true centre \(d=0\), the zero fresh colour goes deeper

The loss \(Ln^4/(pq)\) is not needed at \(d=0\). In fact for typical
pairs the same exact \(q\)-zero inventory satisfies
\[
 \sum_{\substack{s\ne0\bmod pq\\q\mid s}}S_s(0)
 \ \ge\ \frac{T_8(B)-Ln^4q^2}{16p^2q^3}
             -L\left(\frac{n^2}{q}+\frac{n^4}{p q^2}\right).       \tag{4}
\]
Let \(U_q(t)=q^{-1}\sum_{k\bmod q}|F_B(t+k/q)|^2\), and let
\(V_q(t)=U_q(t)-|B|\). These are real waves. The \(p\)-colour
coefficients of \(V_q\), sampled over \(t+j/p\), are the literal
\(q\)-divisible chord waves after removing the true diagonal;
their zero \(p\)-colour vanishes by injectivity. Applying Parseval
then Cauchy in the \(p\)-colour index, and retaining the diagonal
in the resulting nonnegative square, gives
\[
       \sum_s\int|b_s|^4\ \ge\ p^{-2}\int|V_q|^4.
\]
If any \(q\)-tooth has \(|F_B(t+k/q)|^2\ge 2nq\), then
\(U_q\ge2n\ge2|B|\), hence \(|V_q|^4\ge U_q^4/16\).
In particular it is at least \(1/(16q^4)\) times the sum
of the eighth powers on **all** those high teeth. Integrating over
the original circle returns \(q\) times the high part of \(T_8(B)\).
The discarded low part is at most \(Ln^4q^2\) by the fourth
moment. Exact properness costs only the last term of (4), by §3.
Since \(T_8(B)\ge T/L\), this proves a positive lower
\(T/(L p^2q^3)\) at \(q\le n^{\delta-\epsilon}\), including
\(q=n^{1-\epsilon}\) in the near-sixth case after allowing fixed
power slack. Here \(\delta\le1+o(1)\) follows from the elementary
fourth-moment bound. The improvement uses identical real angles
and does not assert a signed analogue away from \(d=0\).

## 5. True raw divisibility for every cubic, by auxiliary preimage thinning

For arbitrary \(f\) at a good prime \(q\), one may pass to a genuinely
retained \(C=C_{p,q}\subset B_p\), without weakening \(H_{B_p}(d)\)
by more than a constant and an error \(o(T/L)\) at any winning
shift. For each score residue modulo \(q\), independently choose
one of its at most three raw residue preimages, each with
probability \(1/3\), or leave it empty with the remaining
probability. Retain all true roots in the chosen raw residue
over that score residue. In the resulting alphabet, score
\(q\)-divisibility implies raw \(q\)-divisibility identically,
and the old \(p\)-decoder still works in the fixed \(B_p\).

Here is the true-word justification for preserving the angular
stock, not a monotonicity assertion. In the eighth integral of
the centered error \(F_C-F_B/3\), an actual octet with a
\(q\)-score residue appearing only once has expected coefficient
zero. If there is no such singleton and also no pair of distinct
actual roots with congruent scores modulo \(q\), each literal
root occurs at least twice; only \(O(n^4)\) such octets exist.
The remaining octets have a pair of distinct true scores
congruent modulo \(q\). For a conditional typical \(q\), there
are at most \(L T_8(B)/q\) of these by the polynomial-height
divisor average on each already-true octet. The expected
integrated eighth power of the centered error is thus at most
\(L(n^4+T_8(B)/q)\). Choose one genuine retained alphabet with
this bound. It is power-small relative to \(T\) at polynomial
\(Q\) and fixed excess, so the telescoping Hölder estimate
preserves the winning shift uniformly for this choice. No
auxiliary chart is chosen in response to the real shift.

Consequently (3) gives genuinely raw-\(q\)-divisible signed
chord stock in its stated range for **every** cubic, and (4)
gives it at \(d=0\) up to \(q\le n^{\delta-\epsilon}\).
The same reasoning works with a fixed number of auxiliary
prime factors: the product modulus has at most \(3^r\) raw
preimages per score residue, and the conditional polynomial-scale
divisor argument is unchanged. The retained alphabet is
auxiliary-dependent even though the native \(p\)-decoder is not.

**Boundary.** The zero-colour subtraction \(Ln^4/D\) in (1)
is a real cost for arbitrary signed shifts. Section 4 removes it
only at the true centre using a fourth power of a real wave.
The near-\(n^2\) unrestricted CRT saturation does not imply the
same fixed fresh colour away from that centre. None of the
estimates supplies a low-degree mixed relation in the
[balanced native score atlas](../checkpoints/original-native-balanced-score-atlas.md),
nor proves an integer energy upper or the original scalar bound.
