# Literal H-prime denominators: a true raw cut, the reduced five-root gate, and a growing obstruction

**Unrestricted scalar fifth-power theorem OPEN.** In the exact integer model, a small menu of raw denominators for the literal \(H'\) costs the target scale without reading a fifth root. A menu of reduced denominators is different: with five true roots its primitive cross-gap quotient is divisor-read, but the common divisor of the two cross differences remains unpaid unless independently supplied. The distinction is real even for positive pure-cubic octets with an ordinary verified inert prime.

Use actual rows \(E=(x,y;X,Y)\), \(F=(u,v;U,V)\), common exact nonzero \(C=F_0(x)-F_0(y)-F_0(X)+F_0(Y)=F_0(u)-F_0(v)-F_0(U)+F_0(V)\), where \(F_0(z)=z^3+\kappa z\) is the fixed depressed cubic (clear fixed denominators if necessary). All physical roots lie on the usual fixed same-sign tail; exact repeats are in their prior global paid class. Set
\[
 A=x-X,\quad B=y-Y,\quad A'=u-U,\quad B'=v-V,\quad
 D_A=A-A',\quad D_B=B-B',\quad
 C'=F_0(x)-F_0(X)-F_0(u)+F_0(U).
\]
The literal live port is
\[
 H'=C'N/D,\qquad D=D_AD_B,\quad
 N=(x-u)(y-v)-(X-U)(Y-V),
\]
on \(D,D_A,D_B,C',N\ne0\). Write \(L=M^{o(1)}\) for exact finite-degree divisor losses. No statement concerns a substituted numerator or a fixed chart residue.

## 1. A raw denominator menu

Given the whole first row and an actual raw denominator \(D\ne0\), factor \(D=D_A D_B\) with signs and read \(A',B'\). With these actual gaps the opposite row satisfies the fixed binary quadratic equation
\[
       3A'(u+U)^2-3B'(v+V)^2
                  =4C-(A'^3-B'^3)-4\kappa(A'-B').
\]
On the nonzero-norm part it has \(L\) true integral solutions at polynomial height by the standard binary norm divisor/unit bound (including the split nonzero case), and the gap and sum recover the four roots. If the norm is zero, the signed nonzero \(C\) itself gives \(L\) pairs \((A',B')\) via
\[
              (A'-B')(A'^2+A'B'+B'^2+4\kappa)=4C .
\]
For each such pair at most \(O(n)\) actual rows are possible (choose \(u\), then \(U\) is fixed and the opposite midpoint has at most two choices). Thus the zero-norm group contributes \(Ln^5\) total against the other half, since the total number of physical other rows is at most \(n^4\). The nonzero-norm part with an early raw \(J\)-menu depending on the true first row costs \(Ln^4J\). In particular \(|D|\le n^{1+o(1)}\) is an actual unconditioned target-scale terminal, not a statement that such a denominator occurs on most original octets.

## 2. Five roots and a reduced denominator: what is read and what is not

Let \(b>0\) be the exact reduced denominator of the same nonzero rational \(H'\), and let \(m=\gcd(|D_A|,|D_B|)\), \(q_A=D_A/m,\ q_B=D_B/m\). In addition to the old first row, read only one genuine target root \(u\), and put \(r=x-u,\ s=y-v\). The exact two numerator reductions are
\[
 \begin{split}
 N&=D_A s+D_B r-D_AD_B,\\
 C'&\equiv 3A r(x+u-A)\pmod{D_A}.
 \end{split}
\]
The second is the fixed-gap difference of two true depressed cubic chords, with \(x-X\equiv u-U\pmod{D_A}\); its linear cubic coefficient cancels. Since \(D\mid b C'N\), reduction modulo \(q_A\) after cancelling the common \(m\) in \(N\) gives, by \((q_A,q_B)=1\),
\[
                      q_A\mid 3 b A r^2(x+u-A).                \tag{1}
\]
This is a nonzero polynomial-height integer: \(r=0\) is a true repeat, \(x+u-A=u+X\) is nonzero on the same-sign tail, and \(A\ne0\) on the genuine chart. Thus \(q_A\) is fixed to \(L\) possibilities by the five-root input and **one exact reduced denominator**, with no prime-support assumption on \(q_A\) itself.

If \(m\) is also in an early menu of \(J_m\) possible integers, \(D_A=mq_A\) gives \(U\) directly, and the exact opposite cross score \(F_0(v)-F_0(V)=F_0(u)-F_0(U)-C\) gives \(L\) remaining roots. Its zero score is a physical repeat on this signed tail, already removed. A polynomial-height known integer with support containing all prime factors of \(m\) is enough to replace its menu by \(L\): the exponent vectors of integers \(m=O(M)\) over that support are subpower by the elementary Rankin bound. An early \(J\)-menu for \(b\) therefore yields \(Ln^5JJ_m\) in this precise five-root scheme. The support of \(m\) is **not** inferred in (1). In particular, a fixed \(\gcd(D_A,D_B)=1\) cut makes the reduced-denominator decoder unconditional, whereas using the raw denominator did not require this cut or fifth root.

## 3. Genuine growing cancellation, including an actual ordinary prime

For every positive integer \(m\), take the pure cube and the following *positive eight distinct roots*:
\[
\begin{split}
  E&=(1+3m,\ 1+m;\ 240+468m,\ 240+492m),\\
  F&=(23+55m,\ 23+37m;\ 262+514m,\ 262+534m).
\end{split}
\]
They are a true collision at their common nonzero signed level \(C\). Indeed on the four base residues \(t=(1,240,23,262)\), plus roots have form \(t_i+(2t_i+\delta_i)m\), minus roots \(t_i+(2t_i-\delta_i)m\), with \(\delta=(1,12,-9,-10)\). Since \(\sum t_i^2\delta_i=\sum\delta_i^3=0\), the cubic signed sum vanishes identically in \(m\). In the displayed assignment the plus roots are exactly \(x,Y,v,U\); the two displayed four-root rows share \(C>0\).

Directly,
\[
        D_A=-6m,\qquad D_B=6m,\qquad N=-60m^2,\qquad D=-36m^2 .
\]
Thus \(\gcd(D_A,D_B)=6m\) and the raw denominator has quadratic height, yet \(H'=(5/3)C'\) has exact reduced denominator \(1\) because cubes equal their raw roots modulo \(3\) and \(C'\equiv D_A\equiv0\bmod3\). For any prime \(m\) exceeding the fixed small constants, its valuation in the natural five-prefix factor \(3A(x-u)^2(x+u-A)\) of (1) is zero: the residues of \(A,B,x-u,x+u-A\) are respectively \(-239,-239,-22,263\), independent of \(m\). This is **not** a claim that no early data can detect \(m\): in this example the ordinary gaps within \(E\) do reveal it. It is an obstruction to inferring the common modulus from the displayed reduced-denominator identity, from those cross factors, or from the size of \(b\) alone.

For \(m=1013\) there is even an honest inert native \(p=3659\) dividing the nonzero true ordinary upper-score difference \(t=-120384314533952\); all eight signed raw lifts are injective, the two score curves are ordinary, and the literal \(I,H'\) units and required raw shape flags hold. This gives no asymptotic excess or uniform claim about a named prime on every member. The growing example expressly does not contradict the fifth-power conjecture or the conditional decoder, and the spacing reciprocity for \(H'\) must use the **reduced** rational denominator rather than equate its height with the raw product.

**Regression.** `node experiments/native_literal_hprime_denominator_gcd.cjs` checks the two cancellation coefficients, actual eight roots and exact cubic collision in several heights, fixed residue obstructions for the named prefix factors, and the actual ordinary prime fixture.


## 4. Stronger exact example with both ordinary and crossed early factors uninformative

The common hidden modulus can evade **both** ordinary within-row gaps, all the elementary crossed prefix factors in (1), the lag, and the crossed score numerator. For a second fixed pure-cubic family take
\[
\begin{split}
 E&=(14+157m,\ 15+187m;\ 9+217m,\ 18+487m),\\
 F&=(12+464m,\ 17+614m;\ 7+238m,\ 20+628m).
\end{split}
\]
All eight actual roots are positive and distinct for every integer \(m\ge1\). To verify exact cubic equality without a search over fibres, the two crossed base quartets in signed order \(+,-,-,+\) are \((14,9,12,7)\) and \((15,18,17,20)\), each with exact score \(630\). Use the common initial direction \(q=(-263,-53,104,28)\) in those two orders: the linear and quadratic differences of the corresponding expansions are zero, because
\[
 -29q_1+243q_2+145q_3-351q_4=0,\qquad
 -q_1^2+9q_2^2+5q_3^2-13q_4^2=0.
\]
The cubic direction parts match since \(q\) is common. Adding \(30\) times each base quartet to its direction maintains the identity and gives the displayed positive roots. Thus old \(C\) agrees exactly for all \(m\), with nonzero old lag and \(C'\).

For this assignment
\[
 D_A=D_B=-286m,\qquad N=128128m^2,\qquad D=81796m^2,
               \qquad H'=(224/143)C'.
\]
The reduced denominator therefore divides the one fixed \(143\), while \(\gcd(D_A,D_B)=286m\). For prime \(m\) larger than all the listed fixed residue factors, all the ordinary and crossed natural prefix products \(A,B,A\pm B,j,r,k,s,j\pm r,k\pm s,x-u,u+X\) are \(m\)-units (here \(j=x-y,r=X-Y,k=u-v,s=U-V\)). The positive roots are themselves \(m\)-units. The true score lag and crossed \(C'\) are also \(m\)-units, with constant residues \(2554\) and \(630\): unlike cancellation through \(C'\), the large unpriced modulus here is concealed by the literal bilinear numerator \(N\). So the first example's explanation by visible ordinary gap factors is not universal. This still does not prove multiple completions for one frozen five-root prefix, or constrain every imaginable early arithmetic function.

The exact test also takes \(m=1009\) and the actual distinct inert ordinary prime \(p=4241\) dividing the true lag \(132431984724751426\), where the relevant unit flags and ambient signs all hold. The large invisible prime and the assigned clean phase prime are not being identified.
