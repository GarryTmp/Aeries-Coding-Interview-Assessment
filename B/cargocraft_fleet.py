def solve() -> None:
    t = int(input())
    for _ in range(t):
        n = int(input())

        # 4a + 6b = n  →  gcd(4,6)=2, so n must be even.
        # n = 2 is the only even number < 4 that cannot be formed.
        if n % 2 == 1 or n == 2:
            print(-1)
            continue

        m = n // 2          # 2a + 3b = m

        # --- max crafts: minimise b ---
        b_min = 0 if m % 2 == 0 else 1

        # --- min crafts: maximise b ---
        b_max = m // 3
        if b_max % 2 != m % 2:
            b_max -= 1

        max_crafts = (m - b_min) // 2
        min_crafts = (m - b_max) // 2

        print(min_crafts, max_crafts)


if __name__ == "__main__":
    solve()
