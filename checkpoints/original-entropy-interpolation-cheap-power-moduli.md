# An almost optimal power modulus for any low-doubling integer set

**PROVED.** This supplies the missing affordable modulus for the [one-modulus occupancy theorem](original-cubic-occupancy-hermite-physical-kernel.md). Consequently **all** convex progressions of rank \(o(\log M)\) now give the sharp cubic occupancy exponent, and one gets a fixed near-unit spectral window at the fifth scale; see the [application](original-all-sublog-rank-and-fixed-near-unit-width.md). This does **not** yet give an efficient convex progression for an arbitrary small-doubling set. The unrestricted eighth moment remains open.

## 1. Statement

Let \(N\to\infty\), \(C>0\) fixed, and \(Y\subset[-N^C,N^C]\cap\mathbb Z\) nonempty with
\[
      |Y|=N^{b+o(1)},\qquad |Y+Y|\le N^{o(1)}|Y|.
\]
For any fixed \(\beta>0\) and positive integer \(h\) there is an integer \(d=N^{\beta+o(1)}\), \(d\le N^\beta\), such that
\[
                    \boxed{|Y\bmod d^h|\ge N^{\min(b,h\beta)-o(1)}.}         \tag{1}
\]
The **same** \(d\) works for any fixed finite list of input sets and powers (with one common \(\beta\)). The modulus may be composite. In particular for \(h\beta\ge b\) and every fixed \(l\ge1\), this gives
\[
                      |(lY-lY)\cap d^h\mathbb Z|\le N^{o(1)}.              \tag{2}
\]
Here \(lY\) is a sumset. For (2), add one representative of each class of \(Y\bmod d^h\) to all the displayed multiples. The sums are distinct and lie in \((l+1)Y-lY\), of size \(N^{b+o(1)}\) by Plünnecke–Ruzsa. The affordable full-projection case \(d\le |Y|^{1/h}N^{o(1)}\) needs no strict exponent gap in (1).

We use the convention that constants fixed before \(N\) tends to infinity may be arbitrarily large; in particular all sumset orders used for a prescribed accuracy are fixed. Equivalently, for each \(\eta>0\) we find \(N^{\beta-\eta}\le d\le N^\beta\) and lose at most \(\eta\) in the exponent of (1), for large \(N\). Letting the prescribed accuracy tend to zero sufficiently slowly gives the displayed form. For variable \(\log_N|Y|\) in a bounded interval, the statement with that quantity in place of \(b\) follows by subsequences.

The route is as follows. Use binary entropy to locate the almost full bits. Fold their positions over a carefully chosen block length. A fixed confluent Vandermonde calculation would expose independent active **columns**, but different digits of the input can encode one another. An extra interpolation variable and independent copies of the *whole* input transfer a lower bound for a triangular conditioning order to a single ordinary integer modulus. In particular the proof does not treat deterministic carry digits as constants or as linear functions. The digit and modulus ideas originate in the [prime-radix graph](https://github.com/Su-long-ai/math/blob/8aae80c1de6de5cd47d88a3efeec07e3d3bef04f/notes/original-dyadic-address-tree-near-unit-receiver.md) and [affine-code power modulus](https://github.com/Su-long-ai/math/blob/06833655747dfde8be8606a23229cfd5a4720daf/notes/original-prime-radix-affine-code-modulus-receiver.md); neither an affine code nor a no-wrap progression is assumed here.

## 2. Low-to-high bits of a genuine integer

All entropies and logarithms in this argument use base two. Translate each set separately so it consists of nonnegative integers with \(0\in Y\); neither doubling nor the image sizes change. Set \(L=\log N\). Take \(U\) uniform on \(Y\), and let \(U_j\) denote its bit at \(2^j\), starting at \(j=0\). Put
\[
             e_j=H(U_j\mid U_0,\ldots,U_{j-1}),\qquad
             E=\{j:e_j\ge1/2\}.
\]
Extend the sequence by zeros. Its support is in \([0,C_0L]\) for some fixed \(C_0\). We claim
\[
 \sum_j |e_j-{\bf1}_E(j)|=o(L),\qquad
 |E|=bL+o(L),\qquad
                   |E\mathbin\triangle(E+1)|=o(L).                           \tag{3}
\]

First, for every fixed \(l\), the entropy of the sum of \(l\) independent copies is at most \(H(U)+o(L)\), since \(|lY|\le |Y|N^{o(1)}\). At bit \(j\) condition additionally on all lower input bits in the \(l\) copies: the carry is known and the new bit is an XOR of conditionally independent bits, followed by a known flip. If \(e_j\ge\tau>0\), the expected absolute bias of one conditioned bit is at most \(1-c_\tau<1\): with probability at least \(\tau/2\) its conditional entropy is at least \(\tau/2\). The product of absolute biases therefore has expectation at most \((1-c_\tau)^l\). Binary entropy is at least one minus absolute bias, so the output bit conditioned only on earlier **output** bits has entropy at least \(1-(1-c_\tau)^l\). It follows that
\[
            \sum_{j:e_j\ge\tau}(1-e_j)
                 \le o(L)+O_{C_0}\big((\tau+(1-c_\tau)^l)L\big).
\]
For \(0<\tau<1/2\), this bounds the deficit on \(E\) and the total entropy on \(\{\tau\le e_j<1/2\}\); the remaining bits contribute at most \(O_{C_0}(\tau L)\). First let \(N\) tend to infinity, then \(l\) grow, then \(\tau\) decrease. This proves the first assertion; the second follows by the chain rule.

For independent \(U,U'\), the bit entropy of \(U+2U'\), conditioned on its own lower bits, is at least \(\max(e_j,e_{j-1})\). Indeed condition further on the lower contributing bits of the two inputs, so the carry is known, and use the entropy inequality for the sum of independent variables modulo two. The support is in \(3Y\), giving \(\sum_j (e_{j-1}-e_j)_+=o(L)\). The total variation is twice this sum. The first assertion then gives the last one in (3).

## 3. Folding an arbitrary pattern of active bits

Choose a small constant \(a>0\) to be fixed in terms of the required accuracy. There is a **common integer** \(m\) with \(m/L\in[a-o(1),2a+o(1)]\) for which
\[
 c_j=\#\{i\ge0:im+j\in E\},\quad 0\le j<m,\qquad
               \sum_{j=0}^{m-1}\left|c_j-\frac{|E|}{m}\right|
                         \ll \sqrt{a}\,L+o_a(L).                                 \tag{4}
\]
The implicit constant may depend on the size of the fixed list and \(C_0\), not on \(a\). Use the function
\[
     u(t)=\sum_{j\in E}{\bf1}_{[j/L,(j+1)/L)}(t),\qquad B=\int u=|E|/L .
\]
For a real \(v\in[a,2a]\), periodize to \(C_v(x)=\sum_{i\in\mathbb Z}u(x+iv)\). By Fourier series and Parseval,
\[
 \frac1v\int_0^v |v C_v(x)-B|^2\,dx
                        =\sum_{j\in\mathbb Z\setminus\{0\}}|\widehat u(j/v)|^2 .
\]
Averaging over that range gives \(O(a)\) uniformly in the bit pattern. Indeed for the positive terms, the change of variable \(s=j/v\) gives
\[
  \int_0^\infty |\widehat u(s)|^2
           \left(\sum_{a s\le j\le 2a s,\ j\ge1}\frac{j}{a s^2}\right)ds
                    \ll a\int_{\mathbb R}|\widehat u(s)|^2ds=aB\,O(1).
\]
When there are any terms, \(as\ge1/2\), proving the elementary bound on the weight. The negative terms are identical. Choose one \(v\) with the indicated mean-square bound for the sum over the finite list of inputs. By Cauchy,
\(\int_0^1|v C_v(vx)-B|dx\ll\sqrt a\).

Round \(vL\) to the nearest integer \(m\) and put \(v'=m/L\). For \(x\in[0,1)\), every argument \(v(i+x)\) with \(0\le i\le O_{C_0,a}(1)\) moves by \(O_{C_0,a}(1/L)\). By (3) the indicator \(u\) has only \(o(L)\) boundary points, so the union of affected \(x\)'s has measure \(o_a(1)\); the change in the prefactor is also harmless. This proves the same integral bound for \(v'\) with an additional \(o_a(1)\), precisely (4) after multiplying by \(L\). Without the variation assertion, rounding an arbitrary moving bit pattern here would not be justified.

## 4. Polynomial remainders and their physical modulus

Set \(q=2^m\) and \(k=\lfloor\beta L/m\rfloor\), taking \(a\) small enough that \(k\ge1\). Choose a fixed integer \(R\) larger than \(C_0L/m+2\) and all \(hk\) for the list. It can be chosen in terms of \(a,C_0,\beta,h\), independently of \(N\). Write
\[
       U=T(q),\quad T(X)=\sum_{i=0}^{R-1} T_i X^i,\quad 0\le T_i<q.
\]
The \(T_i\) are **not** assumed independent. Define
\[
 \begin{split}
   g(X)&=\prod_{j=1}^k(X-j), &
   G_s(X)&=\prod_{j=1}^k(X-sj)=s^k g(X/s),\\
   P_i(X)&=X^i\bmod g(X)^h, &
   D_s T&=\sum_{i=0}^{R-1}s^i T_i P_i(X)
                  =T(sX)\bmod g(X)^h .
 \end{split}                                                               \tag{5}
\]
We view polynomials of degree \(<hk\) as vectors of their **integer coefficients**. Any at most \(hk\) columns \(P_i\) are linearly independent over the reals. Otherwise a nonzero polynomial supported on at most \(hk\) monomials would have \(k\) distinct positive roots of multiplicity \(\ge h\), contradicting Descartes' rule of signs.

For each fixed positive integer \(s\) the physical candidate \(d_s=G_s(q)\) is positive for large \(N\), and
\[
            N^{\beta-2a-o(1)}\le d_s\le q^k\le N^\beta .
\]
For any fixed integer \(A_0\ge1\) and \(V=\sum_i V_i X^i\) obtained by adding \(A_0\) digit polynomials of elements of \(Y\), the set of possible \(D_s V\)'s has cardinality at most
\[
                O_{R,h,k,s,A_0}(1)\, |Y\bmod d_s^h|\,N^{o(1)}.                  \tag{6}
\]
To verify this without any assumption about digit carries, let \(W(X)=V(X)\bmod G_s(X)^h\). Then \(W(sX)=D_s V\). The \(hk\) coefficients of \(W\) are integers of absolute value \(O_{R,h,k,s,A_0}(q)\). Also \(W(q)\equiv V(q)\bmod d_s^h\). Each such residue thus has only \(O(1)\) possible actual integer values \(W(q)\), since \(d_s^h\asymp q^{hk}\). For a specified value, the lowest coefficient is fixed modulo \(q\), with \(O(1)\) lifts, and likewise each successive coefficient after subtraction and division by \(q\). There are only \(O(1)\) possible coefficient vectors. Finally
\[
       |A_0Y\bmod d_s^h|\le |Y\bmod d_s^h|\frac{|(A_0+1)Y|}{|Y|};
\]
add a largest residue fibre of \(Y\) to one representative of each image class of \(A_0Y\). This proves (6).

## 5. Interpolation to remove the dependence between digit blocks

Choose a large fixed integer \(D\ge R\) and take \(D\) independent copies \(T^{(0)},\ldots,T^{(D-1)}\) of the entire digit polynomial. Form a vector-valued polynomial in a second variable:
\[
 \mathcal B(Z)=\sum_{l=0}^{D-1}\sum_{i=0}^{R-1} P_i\,T_i^{(l)} Z^{i+l}
           =\sum_{t=0}^{D+R-2} B_t Z^t .
\]
The \(D+R-1\) evaluations at \(s=1,\ldots,D+R-1\) determine every coefficient by ordinary interpolation over \(\mathbb Q\). Each evaluation equals \(D_s(\sum_l s^l T^{(l)})\), to which (6) applies with the fixed (possibly very large) number of summands \(\sum_l s^l\), repetitions allowed. Thus
\[
 \sum_t H(B_t\mid B_0,\ldots,B_{t-1})
       \le \sum_{s=1}^{D+R-1}\log |Y\bmod d_s^h|+o(L).                  \tag{7}
\]
All choices of \(k\) are in a fixed finite range, so these estimates hold uniformly in the actual value chosen in §4.

For \(R-1\le t\le D-1\) consider
\[
                  B_t=\sum_{i=0}^{R-1}P_i T_i^{(t-i)} .
\]
The earlier coefficients are measurable with respect to all blocks \(T_j^{(l)}\) with \(j+l<t\). Condition further on all those blocks. Now each of the \(R\) displayed inputs comes from a **different** independent copy, conditioned only on that copy's genuine lower blocks. The copies are still conditionally independent. This is exactly where a single unconditional remainder map would not suffice.

Read \(B_t\) in low-to-high chunks of a fixed large length \(B_*\) bits in all its coordinates, retaining only complete chunks within the first \(m\) bits (use ordinary Euclidean residues also for negative coordinates). At each chunk, condition further on the earlier bits of all the input blocks in the display. These determine both the previously read output bits and the incoming carry. Ignore a chunk if some \(i\) has a transition of \({\bf1}_E(im+j)\) inside it; these chunks and the incomplete end cost \(o_{a,B_*}(L)\) bits by (3). On any other chunk choose \(\min(c_j,hk)\) columns active throughout the chunk, by a fixed rule depending only on the pattern \(E\). Condition also on all the **unselected** current input chunks. This does not change the conditional laws in the selected copies. All the extra conditionings are for lower bounds on individual conditional entropies.

For an index set \(I\) of selected columns, the linear map from its chunk values \(v_i\in[0,2^{B_*})\cap\mathbb Z\) to \(\sum_{i\in I} P_i v_i\) is injective over \(\mathbb Q\) by (5). Each coordinate of its integer output has absolute value \(O_{R,h,k}(2^{B_*})\), so reduction modulo \(2^{B_*}\) costs at most \(O_{R,h,k}(1)\) bits of entropy in total. No invertibility modulo two is needed. Up to a conditioned translation this reduction is exactly the observed output chunk. By independence between copies and the chain rule *within each input* its conditional entropy, averaged over the conditioning, is at least
\[
                  \sum_{i\in I}\sum_{j\ {\rm in\ chunk}} e_{im+j}
                             -O_{R,h,k}(1).
\]
Summing and using (3) and (4), we obtain for every interior \(t\)
\[
\begin{split}
 H(B_t\mid B_0,\ldots,B_{t-1})
     &\ge \sum_{0\le j<m}\min(c_j,hk)-O_{R,h,k}(L/B_*)-o_{a,B_*}(L)\\
     &\ge \min(|E|,mhk)-O(\sqrt a\,L)-O_{R,h,k}(L/B_*)-o_{a,B_*}(L)\\
     &\ge \big(\min(b,h\beta)-O(\sqrt a+ha)-O_{R,h,k}(1/B_*)\big)L-o_{a,B_*}(L).
\end{split}                                                               \tag{8}
\]
The count of missing end coefficients in (7) is at most \(2R-2\); simply use nonnegativity there.

Divide (7) by \((D+R-1)L\). By (8) the average exponent of the physical images is at least
\[
       \min(b,h\beta)-O(\sqrt a+ha)-O_{R,h,k}(1/B_*)-O_{C_0}(R/D)-o(1).
\]
Each individual exponent is at most \(\min(b,h\beta)+o(1)\), by the sizes of the set and the modulus. Thus by adding the deficits over the fixed list of inputs and powers there is **one** \(s\) giving at most the sum of the average losses, up to \(o(1)\), on every member. First take \(a\) small, then \(B_*,D\) sufficiently large in terms of the resulting fixed parameters, then \(N\) large. This proves (1), including the common-modulus assertion.

## 6. Scope and checks

The hypotheses concern ordinary *integer* growth, not just a formal list of active digits. Without that hypothesis the upper bound for repeated digit polynomials in (6) would not follow. Both the order \(D\) and the sums in (6) are fixed only after an accuracy is prescribed. There is no claim of polynomial dependence of any constants on the accuracy, or of primality of any selected modulus. A supplied denominator \(p\asymp n\) in a marked secant argument is not automatically replaceable by \(d_s\).

The [finite regression](../experiments/original_entropy_interpolation_moduli.py) checks remainders, carry ambiguity, independence of the selected columns, an input with exactly correlated digit blocks for which one evaluation loses the entire input, the interpolation entropy inequality, physical projection tests and a true fifth-scale calibration. These are tests of the algebra, not a numerical verification of asymptotic quantifiers.
