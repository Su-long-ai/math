# Entropy pricing on the original hereditary indicator law (no optimizer substitution)

The [weighted optimizer entropy law](original-two-sided-hereditary-and-weighted-optimum.md) has a useful power-scale variant directly on the already established indicator hereditary stock. It avoids replacing the original reciprocal-row or outer records by a different optimizing distribution. This is a sufficient global pricing interface, not a supply of the required cheap labels.

Let A be the original hereditary maximizer with n roots, M<=n^C,
    T=E8(A)=K n^(5+kappa), E8(B)<=K |B|^(5+kappa) for every B subset A,
and q=8/(5+kappa) in (1,2). Let pi be the uniform law on its genuine ordered scalar octets, and u the uniform law on A (the actual one-slot marginal of pi need not equal u). All K and q here are from this same indicator maximizer.

## 1. An exact polylogarithmic mixed product bound

For arbitrary nonnegative weights a on A, list them in decreasing order b_1>=...>=b_n. The layer-cake proof of [weighted transfer](original-weighted-optimizer-native-and-conductor-transfer.md) at the borderline exponent gives
    ||S_a||_8 <= K^(1/8) sum_j b_j (j^(1/q)-(j-1)^(1/q))
              <= C_q K^(1/8) (log(2n))^(1/q') ||a||_q,
where q'=q/(q-1). The last sequence is bounded by C_q j^(-1/q'), whose q'-power sum is O(log(2n)). This holds for all weights, including extremely uneven ones; it is not a finite dyadic minimum-weight assumption.

For any eight actual nonnegative slot functions g_i, the mixed scalar Fourier integral followed by Holder then gives
    E_pi product_i g_i(X_i)
      <= L_0 product_i (E_u g_i^q)^(1/q),
    L_0=C_q^8 (log(2n))^(8/q').
Here the factor n^(8/q)=n^(5+kappa) in the conversion from counting norms to u cancels exactly against T/K. The same factor is valid for distinct source/target functions. It also holds without any extra constant for indicator functions individually, by the original hereditary bound and Holder. The polylog is only needed for general weight functions in the entropy variational step.

Consequently for every Q absolutely continuous with respect to pi,
    sum_i KL(Q_i || u) <= q [KL(Q||pi)+log L_0].       (1)
Indeed insert g_i=exp(v_i/q) in the mixed product inequality and use the variational characterization of relative entropy, optimizing the eight v_i separately. This is an entropy statement about the original physical records. It is not the exact fixed covariance gap of the weighted optimizer; the log L_0 term prevents differentiation at the constant functions.

## 2. Actual labels, conditional entropy and variable menus

Let Q be any actual normalized good stock on the original octets, of density <=T/B with respect to pi, where B is its unrenormalized total weight on the original counting scale. For example choose the actual dyadic/marked stock with bounded nonnegative weights <=1; a bounded number of physical copies can be explicitly absorbed in the density bound. If Q arises with additional random reference or prime names, take its marginal on the octets here and keep those names as a joint auxiliary label Z.

Apply (1) to the conditional octuple laws Q(.|Z) and average. By the KL chain rule,
    sum_i [log n-H_Q(X_i|Z)]
        <= q [I_Q(Z;X_1,...,X_8)+KL(Q||pi)+log L_0]
        <= q [H_Q(Z)+log(T/B)+log L_0].
Thus the actual weighted mass obeys
    B <= L_0 T exp(H_Q(Z) - (1/q) sum_i [log n-H_Q(X_i|Z)])
      = L_0 K exp(H_Q(Z)+(1/q)sum_i H_Q(X_i|Z)).       (2)
No conditional independence of the label, roots, levels or names has been assumed. In fact I(Z;X) can be used in place of H(Z) if the label has large independent randomization. Entropies are in natural logarithms.

This gives an **average** source/target code criterion even if the total number of available label vectors is enormous. It suffices to prove small actual label entropy together with small *sum of marginal conditional entropies*, not a worst-case joint decoder for every name vector.

Suppose a label produces for slot i a genuine candidate list L_i(Z) of roots, with actual failure probability epsilon_i and with average log list size measured on the success event. The elementary list-Fano inequality gives
    H_Q(X_i|Z) <= h(epsilon_i)
        +(1-epsilon_i) E[log max(1,|L_i(Z)|) | success]
        +epsilon_i log n,
where h is binary entropy. This follows by first revealing the success bit and then counting the allowed roots. Different slots may fail on different events; no free common-success intersection is needed in (2). In particular a power-small exceptional stock or an average subpower list costs o(log n) per slot. The label itself must be the same actual joint object in all eight estimates.

## 3. Direct interface for global prime/secant names

As one concrete use, let Z consist of the four genuine source roots together with a real support label D (e.g. the reduced secant radical, a genuine full-word numerator support, or actual prime witnesses). The source roots then have conditional entropy zero, and
    H_Q(Z)=H_Q(source)+H_Q(D|source)<=4 log n+H_Q(D|source).
Equation (2) yields the explicit source-conditional price
    B <= L_0 K n^4 exp(H_Q(D|source)
                     +(1/q) sum_(target slots i) H_Q(X_i|source,D)).   (3)
For a receiver that supplies a subpower list for each target slot on the actual stock, the second term is o(log n). Thus on any subpower fraction of a hypothetical full hereditary excess, the actual support label must have conditional entropy at least (1+kappa-o(1)) log n. In the other direction, an independently proved conditional entropy upper <=(1+kappa-c) log n would eliminate that stock with a fixed-power saving, even if its worst-case support menu were much larger than n^(1+kappa-c). If the target lists have polynomial sizes, their aggregate entropy penalty enters with the exact factor 1/q.

In particular the [full-word reversal support receiver](original-full-word-reversal-support-receiver.md) and [two-face prime-power receiver](original-reversed-face-numerator-prime-power-receiver.md) can be used with an arbitrary soft forecast of their actual support names: it need not output all possible names uniformly, nor decode all slots simultaneously. The theorem applies only after one proves the actual entropy of the forecast label and the list sizes under the same Q. Choosing an injective name after seeing the entire record is not an entropy saving.

## 4. Native bank and outer-measure accounting

For an actual genuine p~P=n^beta dividing a nonzero physical level, every original octet has O_(C,beta)(1) possible native prime marks. Regeneration of a stock of weight >>T/log P therefore yields marginal Q with density O(log P) relative to pi, and (2) pays only O(log log P) KL cost. If an additional genuine co-bin or signed construction leaves positive weight B=T/P^a times subpower factors, its conditioning cost is a log P, explicitly present in (2). Arbitrary independent prime tests or normalized per-bin reweightings have no such automatic density bound and must be analyzed separately. In particular the original outer row measure is not replaced by the product of its root marginals.

This gives the desired entropy interface in exactly the original indicator setting as well as the alternative weighted optimizer setting. What remains open is supplying a low-entropy joint label on a large original stock; neither the prime-name decoder nor this pricing implication does that. No unrestricted scalar theorem is claimed.
